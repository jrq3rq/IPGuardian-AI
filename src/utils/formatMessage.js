// src/utils/formatMessage.js - Format Grok markdown to HTML (using react-markdown)
import ReactMarkdown from 'react-markdown'

export function formatMessage(content) {
  return <ReactMarkdown>{content}</ReactMarkdown>
}