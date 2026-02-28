# IPGuardian-AI

A privacy-first, local-development AI chatbot that helps founders, entrepreneurs, and inventors protect their ideas using the power of **Grok (xAI)**.

IPGuardian-AI brings a natural-language interface to the full intellectual property lifecycle:

* **Idea capture** & initial patentability assessment
* **Prior art reasoning** & strategy suggestions
* **Patent drafting guidance** & claim optimization feedback
* **Office action response simulation**
* **Portfolio management concepts**
* **Anti-patent-troll defense tactics** (IPR ideas, weak patent flagging)

The **Home page** displays the complete modular prompt system (Meta + Phase-specific prompts) so you can understand exactly how the agent thinks — and copy-paste them into other Grok interfaces if desired.

> [!IMPORTANT]
> **This is not legal advice.** Outputs are AI-generated and may contain errors or hallucinations. Always consult a registered patent attorney/agent before filing anything or making legal decisions.

---

## Features

### Current (MVP)

* **Interface:** Beautiful, responsive chat interface with mobile-friendly layout.
* **Persistence:** Persistent chat history (saved in browser `localStorage`).
* **Security:** Secure xAI Grok API integration (key stored only in `.env`).
* **Transparency:** Home page showing all system prompts transparently.
* **UX:** Basic error handling, loading indicators, and markdown rendering.

### Planned / Roadmap

* Prompt chaining across IP lifecycle phases.
* Simulated patentability & obviousness scoring.
* Claim chart & prior art suggestion helpers.
* DOCX/JSON export for drafts.
* Dark mode toggle & PWA support.
* Optional local/offline LLM fallback.

---

## Tech Stack

* **Frontend:** React 18+, Vite, React Router
* **Styling:** Tailwind CSS
* **API:** xAI Grok API (OpenAI-compatible endpoint)
* **State:** React Context + `localStorage`
* **HTTP:** Axios
* **Formatting:** `react-markdown`

---

## Quick Start

### Prerequisites

* Node.js ≥ 18 (LTS recommended)
* npm (or pnpm / yarn)
* A paid xAI Grok API key (from [console.x.ai](https://console.x.ai))

> [!WARNING]
> **Cost Warning:** Every message consumes tokens on xAI's servers. Usage is billed per token (input + output). Monitor your usage in the xAI console.

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/YOUR-USERNAME/IPGuardian-AI.git
cd IPGuardian-AI

```


2. **Install dependencies**
```bash
npm install

```


3. **Create `.env` file** in the root folder:
```env
VITE_GROK_API_KEY=xai-YourActualApiKeyHere
VITE_GROK_MODEL=grok-4-1-fast
VITE_DEBUG=true

```


*Note: Never commit `.env` — it's already in `.gitignore`.*
4. **Start development server**
```bash
npm run dev

```


Open [http://localhost:5173](https://www.google.com/search?q=http://localhost:5173).

---

## Project Structure

```text
IPGuardian-AI/
├── public/                           # unchanged — good
│   ├── favicon.ico
│   ├── index.html
│   ├── manifest.json               # optional, keep if you want PWA
│   └── images/
│       ├── logo.png
│       ├── logo192.png
│       └── ip-bg.jpg               # optional
├── src/                              # main changes here
│   ├── assets/                     # ← Vite default folder (optional – move images here instead of public/images if you want Vite to optimize them)
│   │   └── ip-bg.jpg
│   ├── components/
│   │   ├── ChatWindow.jsx          # ← prefer .jsx extension (Vite convention)
│   │   ├── MessageBubble.jsx
│   │   ├── InputForm.jsx
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── ErrorDisplay.jsx
│   │   ├── PromptDisplay.jsx
│   │   └── Sidebar.jsx             # optional
│   ├── context/
│   │   ├── ChatContext.jsx
│   │   └── PromptContext.jsx
│   ├── hooks/
│   │   ├── useChat.js              # ← .js is fine, but .jsx is also ok for consistency
│   │   ├── useLocalStorage.js
│   │   └── useApi.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Chat.jsx
│   │   └── About.jsx
│   ├── services/
│   │   └── apiService.js
│   ├── styles/                     # good, but most people now prefer component-level CSS modules or Tailwind
│   │   ├── App.css
│   │   ├── ChatWindow.css
│   │   ├── InputForm.css
│   │   ├── Home.css
│   │   └── index.css               # ← usually the global file (imports Tailwind if used)
│   ├── utils/
│   │   ├── formatMessage.js
│   │   └── validatePrompt.js
│   ├── App.jsx                     # ← Vite uses .jsx by default (not .js)
│   ├── main.jsx                    # ← Vite entry point (not index.js)
│   └── index.css                   # ← global resets (often imported in main.jsx)
├── .env                            # unchanged — use VITE_ prefix
├── .env.example                    # ← add this (good practice: template for others)
├── .gitignore                      # unchanged
├── package.json                    # unchanged
├── tailwind.config.js              # only if using Tailwind
├── postcss.config.js               # ← add this if using Tailwind or PostCSS plugins
├── vite.config.js                  # unchanged — very important for Vite
└── README.md                       # unchanged

```

---

## Disclaimers

* **Not a Lawyer:** This tool is for education and brainstorming only. AI can miss legal nuances or give incorrect advice.
* **Data Privacy:** Data is sent to xAI for processing. No invention data is stored on our servers beyond your local browser history.
* **API Costs:** Grok API is pay-per-use. Long conversations can become expensive quickly.

---

## Contributing & License

Ideas, bug reports, and UI improvements are welcome.

1. Open an issue to discuss major changes.
2. Fork → branch → pull request.

**License:** MIT License. See `LICENSE` file for details.

---

Built to make high-quality IP protection more accessible. Questions? Open an issue or tag **@jrq3rq** on X.

**Would you like me to help you draft a more detailed `CONTRIBUTING.md` file or a license for this project?**