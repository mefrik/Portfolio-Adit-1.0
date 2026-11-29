import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Bot, X, Send, Sparkles, ArrowUpRight, LoaderCircle } from 'lucide-react'
import { askPortfolioAI } from './aiService'
import { suggestedQuestions } from '../../data/portfolio'
import ReactMarkdown from 'react-markdown'

export default function ChatAssistant() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hi, I’m Luna. Ask me about Aditya’s professional background, projects, or technical interests.' }
  ])
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, open])

  async function send(text = input) {
    const clean = text.trim()
    if (!clean || busy) return
    const next = [...messages, { role: 'user', content: clean }]
    setMessages(next)
    setInput('')
    setBusy(true)
    try {
      const result = await askPortfolioAI(clean, messages.slice(-6))
      setMessages(current => [...current, { role: 'assistant', content: result.answer, mode: result.mode }])
    } catch (error) {
      setMessages(current => [...current, { role: 'assistant', content: error.message || 'Something went wrong. Please try again.' }])
    } finally {
      setBusy(false)
    }
  }

  return <>
    <button className="ai-launcher" onClick={() => setOpen(true)} aria-label="Open Aditya AI assistant">
      <Sparkles size={17} /><span>Ask Luna</span>
    </button>
    <AnimatePresence>
      {open && <motion.aside className="chat-panel" initial={{ opacity: 0, y: 24, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 18, scale: .98 }} transition={{ duration: .22 }} aria-label="Aditya AI chat">
        <div className="chat-head">
          <div className="chat-avatar"><Bot size={19}/></div>
          <div className="chat-title"><strong>Luna</strong><span><i/> Portfolio Aditya AI Assistant</span></div>
          <button className="icon-button" onClick={() => setOpen(false)} aria-label="Close chat"><X size={19}/></button>
        </div>
        <div className="chat-messages">
          <div className="chat-note">Answers are based on the professional information provided in this portfolio.</div>
          {messages.map((m, i) => <div key={i} className={`message ${m.role}`}>
            <div className="message-content">
              <ReactMarkdown
                components={{
                  a: ({ href, children }) => (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="chat-link"
                      onClick={(e) => {
                        e.stopPropagation()
                      }}
                    >
                      {children}
                    </a>
                  )
                }}
              >
                {m.content}
              </ReactMarkdown>
            </div>
          </div>)}
          {busy && <div className="message assistant typing"><LoaderCircle size={15}/> Thinking…</div>}
          {messages.length === 1 && <div className="suggestions">{suggestedQuestions.map(q => <button key={q} onClick={() => send(q)}>{q}<ArrowUpRight size={13}/></button>)}</div>}
          <div ref={bottomRef}/>
        </div>
        <form className="chat-input" onSubmit={e => { e.preventDefault(); send() }}>
          <input value={input} onChange={e => setInput(e.target.value)} placeholder="Ask about Aditya…" maxLength={1200} aria-label="Message Aditya AI"/>
          <button disabled={!input.trim() || busy} aria-label="Send message"><Send size={17}/></button>
        </form>
      </motion.aside>}
    </AnimatePresence>
  </>
}
