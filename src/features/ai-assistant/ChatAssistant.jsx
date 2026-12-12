import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Minus,
  Send,
  Sparkles,
  ArrowUpRight,
  Plus,
  Square,
} from "lucide-react";
import ReactMarkdown from "react-markdown";

import { askPortfolioAI } from "./aiService";
import { suggestedQuestions } from "../../data/portfolio";
import "./ChatAssistant.css";

const INITIAL_MESSAGE = {
  role: "assistant",
  content:
    "Hi, I'm Luna. I can help you explore Aditya's professional background, projects, and technical interests. What would you like to know?",
};

function LivingOrb({ state = "idle", size = "normal" }) {
  return (
    <div
      className={`luna-orb luna-orb-${state} luna-orb-${size}`}
      aria-hidden="true"
    >
      <div className="luna-orb-halo" />
      <div className="luna-orb-ring luna-orb-ring-one" />
      <div className="luna-orb-ring luna-orb-ring-two" />
      <div className="luna-orb-core">
        <div className="luna-orb-highlight" />
        <div className="luna-orb-inner" />
      </div>
      <div className="luna-orb-particle luna-particle-one" />
      <div className="luna-orb-particle luna-particle-two" />
    </div>
  );
}

export default function ChatAssistant() {
  const [open, setOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [responding, setResponding] = useState(false);
  const [inputFocused, setInputFocused] = useState(false);
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);

  const bottomRef = useRef(null);
  const inputRef = useRef(null);
  const launcherRef = useRef(null);
  const requestControllerRef = useRef(null);
  const requestIdRef = useRef(0);

  const orbState = busy
    ? "thinking"
    : responding
      ? "responding"
      : inputFocused
        ? "listening"
        : "idle";

  // Keep the latest message visible.
  useEffect(() => {
    if (!open) return;

    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, open, busy]);

  // Focus input when the panel opens.
  useEffect(() => {
    if (!open) return;

    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 180);

    return () => window.clearTimeout(timer);
  }, [open]);

  // Restore focus to launcher when panel closes.
  useEffect(() => {
    if (open) return;

    launcherRef.current?.focus();
  }, [open]);

  // Escape closes the panel.
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeChat();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  // Automatically return orb to idle after a response.
  useEffect(() => {
    if (!responding) return;

    const timer = window.setTimeout(() => {
      setResponding(false);
    }, 1600);

    return () => window.clearTimeout(timer);
  }, [responding]);

  // Cancel active requests on unmount.
  useEffect(() => {
    return () => {
      requestIdRef.current += 1;
      requestControllerRef.current?.abort();
    };
  }, []);

  const closeChat = useCallback(() => {
    setOpen(false);
    setMinimized(false);
  }, []);

  const minimizeChat = useCallback(() => {
    setOpen(false);
    setMinimized(true);
  }, []);

  const openChat = useCallback(() => {
    setMinimized(false);
    setOpen(true);
  }, []);

  const stopRequest = useCallback(() => {
    requestIdRef.current += 1;
    requestControllerRef.current?.abort();
    requestControllerRef.current = null;
    setBusy(false);
    setResponding(false);
  }, []);

  const startNewConversation = useCallback(() => {
    requestIdRef.current += 1;

    requestControllerRef.current?.abort();
    requestControllerRef.current = null;

    setMessages([INITIAL_MESSAGE]);
    setInput("");
    setBusy(false);
    setResponding(false);

    window.setTimeout(() => {
      inputRef.current?.focus();
    }, 80);
  }, []);

  const send = useCallback(
    async (text = input) => {
      const clean = text.trim();

      if (!clean || busy) return;

      const requestId = ++requestIdRef.current;
      const controller = new AbortController();

      requestControllerRef.current = controller;

      const history = messages
        .slice(1)
        .filter(
          (message) =>
            ["user", "assistant"].includes(message.role) && !message.isError,
        )
        .slice(-6)
        .map(({ role, content }) => ({
          role,
          content,
        }));

      setMessages((current) => [
        ...current,
        {
          role: "user",
          content: clean,
        },
      ]);

      setInput("");
      setBusy(true);
      setResponding(false);

      try {
        const result = await askPortfolioAI(clean, history, {
          signal: controller.signal,
        });

        if (requestIdRef.current !== requestId) return;

        setMessages((current) => [
          ...current,
          {
            role: "assistant",
            content: result.answer,
            mode: result.mode,
            sources: result.sources,
          },
        ]);

        setResponding(true);
      } catch (error) {
        if (requestIdRef.current !== requestId) return;

        if (error.message === "Request cancelled.") return;

        setMessages((current) => [
          ...current,
          {
            role: "assistant",
            content: error.message || "Something went wrong. Please try again.",
            isError: true,
          },
        ]);
      } finally {
        if (requestIdRef.current === requestId) {
          setBusy(false);
          requestControllerRef.current = null;
        }
      }
    },
    [input, busy, messages],
  );

  return (
    <>
      {/* Floating launcher */}
      <button
        ref={launcherRef}
        className={`luna-launcher ${open ? "is-hidden" : ""}`}
        onClick={openChat}
        aria-label={
          minimized ? "Restore Luna assistant" : "Open Luna AI assistant"
        }
        aria-expanded={open}
        aria-controls="luna-chat-panel"
        tabIndex={open ? -1 : 0}
      >
        <LivingOrb state={orbState} size="small" />
        <span>{minimized ? "Luna" : "Ask Luna"}</span>
        {/* <span className="luna-launcher-indicator" /> */}
      </button>

      <AnimatePresence>
        {open && (
          <motion.aside
            id="luna-chat-panel"
            className="luna-panel"
            role="dialog"
            aria-modal="false"
            aria-labelledby="luna-chat-title"
            initial={{
              opacity: 0,
              y: 24,
              scale: 0.96,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 18,
              scale: 0.97,
            }}
            transition={{
              duration: 0.28,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {/* Header */}
            <header className="luna-header">
              <div className="luna-header-identity">
                <LivingOrb state={orbState} />

                <div className="luna-header-info">
                  <strong id="luna-chat-title">Luna</strong>
                  <span>
                    <i className="luna-status-dot" />
                    {busy
                      ? "Thinking"
                      : responding
                        ? "Responded"
                        : "AI Portfolio Assistant"}
                  </span>
                </div>
              </div>

              <div className="luna-header-actions">
                <button
                  className="luna-icon-button"
                  onClick={startNewConversation}
                  aria-label="Start new conversation"
                  title="New conversation"
                >
                  <Plus size={17} />
                </button>

                <button
                  className="luna-icon-button"
                  onClick={minimizeChat}
                  aria-label="Minimize Luna"
                  title="Minimize"
                >
                  <Minus size={17} />
                </button>

                <button
                  className="luna-icon-button luna-close-button"
                  onClick={closeChat}
                  aria-label="Close Luna"
                  title="Close"
                >
                  <X size={17} />
                </button>
              </div>
            </header>

            {/* Conversation */}
            <div
              className="luna-conversation"
              aria-live="polite"
              aria-relevant="additions"
            >
              {/* {messages.length === 1 && (
                <div className="luna-welcome">
                  <div className="luna-welcome-orb">
                    <LivingOrb state={orbState} size="large" />
                  </div>
                  <h2>
                    A little about
                    <br />
                    <span>Aditya?</span>
                  </h2>
                </div>
              )} */}

              {messages.length > 1 && (
                <div className="luna-conversation-label">
                  <span>CONVERSATION</span>
                  <span>{messages.length - 1} messages</span>
                </div>
              )}

              {messages.map((message, index) => {
                if (index === 0 && messages.length > 1) return null;

                return (
                  <motion.div
                    key={`${index}-${message.role}`}
                    className={`luna-message-row ${message.role}`}
                    initial={{ opacity: 0, y: 9 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22 }}
                  >
                    {/* {message.role === "assistant" && (
                      <div className="luna-message-avatar">
                        <LivingOrb size="tiny" />
                      </div>
                    )} */}

                    <div
                      className={`luna-message ${
                        message.isError ? "is-error" : ""
                      }`}
                    >
                      <div className="luna-message-content">
                        <ReactMarkdown
                          components={{
                            a: ({ href, children }) => (
                              <a
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="luna-link"
                              >
                                {children}
                              </a>
                            ),
                          }}
                        >
                          {message.content}
                        </ReactMarkdown>
                      </div>

                      {message.role === "assistant" &&
                        !message.isError &&
                        message.sources?.includes(
                          "verified-portfolio-knowledge",
                        ) && (
                          <div className="luna-message-source">
                            <Sparkles size={11} />
                            Verified portfolio information
                          </div>
                        )}
                    </div>
                  </motion.div>
                );
              })}

              {/* Thinking indicator */}
              <AnimatePresence>
                {busy && (
                  <motion.div
                    className="luna-message-row assistant"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    {/* <div className="luna-message-avatar">
                      <LivingOrb state="thinking" size="tiny" />
                    </div> */}

                    <div className="luna-thinking">
                      <span />
                      <span />
                      <span />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Suggested questions */}
              {messages.length === 1 && !busy && (
                <div className="luna-suggestions">
                  <span className="luna-suggestions-label">
                    EXPLORE WITH LUNA
                  </span>

                  {suggestedQuestions.map((question) => (
                    <button key={question} onClick={() => send(question)}>
                      <span>{question}</span>
                      <ArrowUpRight size={14} />
                    </button>
                  ))}
                </div>
              )}

              <div ref={bottomRef} />
            </div>

            {/* Composer */}
            <form
              className="luna-composer"
              onSubmit={(event) => {
                event.preventDefault();
                send();
              }}
            >
              <div
                className={`luna-composer-box ${
                  inputFocused ? "is-focused" : ""
                }`}
              >
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  onFocus={() => setInputFocused(true)}
                  onBlur={() => setInputFocused(false)}
                  placeholder="Message Luna..."
                  maxLength={1200}
                  aria-label="Message Luna"
                  disabled={busy}
                />

                {busy ? (
                  <button
                    type="button"
                    className="luna-send-button luna-stop-button"
                    onClick={stopRequest}
                    aria-label="Stop response"
                    title="Stop response"
                  >
                    <Square size={14} fill="currentColor" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="luna-send-button"
                    disabled={!input.trim()}
                    aria-label="Send message"
                    title="Send message"
                  >
                    <Send size={16} />
                  </button>
                )}
              </div>

              <div className="luna-composer-footer">
                <span>
                  <Sparkles size={11} />
                  Powered by Luna AI v4.1
                </span>
                <span>ENTER TO SEND</span>
              </div>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
