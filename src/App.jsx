import { BrowserRouter, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom'
import Chat from './pages/Chat.jsx'
import Prompts from './pages/Prompts.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'

function Home() {
  return (
    <main className="hero">
      <h2>IPGuardian-AI</h2>
      <p>
        Privacy-first AI companion for founders & inventors.<br />
        Explore patents, prior art, drafting, and troll defense — powered by Grok.
      </p>

      <div className="card-grid">
        <Link to="/chat" className="card">
          <h3>Start Chatting</h3>
          <p>Jump into the full IP chatbot right now.</p>
        </Link>

        <Link to="/prompts" className="card">
          <h3>View Prompts</h3>
          <p>Inspect the modular system prompts powering the agent.</p>
        </Link>
      </div>
    </main>
  )
}

// Reusable NavLink component that disables link if already on the route
function NavLink({ to, children, className = '' }) {
  const location = useLocation()
  const isActive = location.pathname === to

  return (
    <Link
      to={to}
      className={`${className} ${isActive ? 'active' : ''}`}
      onClick={isActive ? (e) => e.preventDefault() : undefined}
      aria-current={isActive ? 'page' : undefined}
    >
      {children}
    </Link>
  )
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <div className="app-container">
        {/* Shared header */}
        <header>
          <div className="container">
            {/* Logo always links to home */}
            <Link to="/" className="logo-link">
              <h1>
                <span>IP</span>Guardian
              </h1>
            </Link>

            <nav>
              <NavLink to="/" className="nav-link">Home</NavLink>
              <NavLink to="/chat" className="nav-chat-link">Chat</NavLink>
              <NavLink to="/prompts" className="nav-chat-link">Prompts</NavLink>
            </nav>
          </div>
        </header>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/prompts" element={<Prompts />} />

          {/* Catch-all: redirect any unknown route to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        <footer>
          Not legal advice • Powered by xAI Grok • For ideation & education only
        </footer>
      </div>
    </BrowserRouter>
  )
}

export default App