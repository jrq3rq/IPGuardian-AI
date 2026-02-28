// src/services/apiService.js - Grok API wrapper (fixed & future-proof)

const API_URL = 'https://api.x.ai/v1/chat/completions'
const API_KEY = import.meta.env.VITE_GROK_API_KEY
const MODEL = import.meta.env.VITE_GROK_MODEL || 'grok-beta'

const MAX_RETRIES = 3
const TIMEOUT_MS = 240000 // 4 minutes max

export async function generateResponse(messages) {
  let attempts = 0

  while (attempts <= MAX_RETRIES) {
    try {
      console.log(`Grok attempt ${attempts + 1}/${MAX_RETRIES + 1}:`, messages[messages.length - 1]?.content?.substring(0, 100) + '...')

      if (!API_KEY) {
        throw new Error('Missing VITE_GROK_API_KEY in .env')
      }

      const maxTokens = Math.max(512, Math.min(8192, Math.ceil(messages.reduce((sum, m) => sum + m.content.length, 0) * 0.75)))

      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${API_KEY}`,
        },
        body: JSON.stringify({
          model: MODEL,
          messages,
          temperature: 0.7,
          max_tokens: maxTokens,
          stream: false, // Change to true later for streaming
        }),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      })

      if (!response.ok) {
        const errorText = await response.text()
        throw new Error(`Grok API error ${response.status}: ${errorText}`)
      }

      const data = await response.json()
      const content = data.choices?.[0]?.message?.content

      if (!content) {
        throw new Error('No content in Grok response')
      }

      console.log('Grok success:', content.substring(0, 100) + '...')
      return content

    } catch (error) {
      attempts++
      console.error(`Attempt ${attempts} failed:`, error.message)

      if (attempts > MAX_RETRIES) {
        let msg = 'Grok is taking too long or failed to respond.'
        if (error.name === 'TimeoutError') msg = 'Request timed out (over 4 min). Try shorter prompt.'
        else if (error.message.includes('401')) msg = 'Invalid or missing Grok API key.'
        else if (error.message.includes('403')) msg = 'Permission denied by Grok API.'
        throw new Error(msg)
      }

      // Exponential backoff
      await new Promise(resolve => setTimeout(resolve, 3000 * Math.pow(2, attempts - 1)))
    }
  }
}

// Future streaming support (uncomment when ready)
export async function streamResponse(messages, onChunk, onComplete, onError) {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        model: MODEL,
        messages,
        temperature: 0.7,
        stream: true,
      }),
    })

    if (!response.ok) throw new Error(`Stream error: ${response.status}`)

    const reader = response.body.getReader()
    const decoder = new TextDecoder()

    while (true) {
      const { done, value } = await reader.read()
      if (done) {
        onComplete?.()
        break
      }

      const chunk = decoder.decode(value)
      // Grok streaming format: data: {"choices":[{"delta":{"content":"text"}}]}
      const lines = chunk.split('\n')
      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const data = line.slice(6)
          if (data === '[DONE]') continue
          try {
            const parsed = JSON.parse(data)
            const delta = parsed.choices?.[0]?.delta?.content
            if (delta) onChunk(delta)
          } catch {}
        }
      }
    }
  } catch (err) {
    onError?.(err)
  }
}

export default {
  generateResponse,
  // streamResponse, // uncomment when needed
}