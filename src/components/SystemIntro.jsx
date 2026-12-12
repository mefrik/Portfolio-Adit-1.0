import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import "./SystemIntro.css";

const aiConfigured = Boolean(import.meta.env.VITE_AI_ENDPOINT);

const wait = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));

const initialStages = [
  {
    title: "Building Frontend",
    detail: "Portfolio interface initialized",
    status: "READY",
  },
  {
    title: "Connecting Backend",
    detail: aiConfigured
      ? "Backend endpoint configured"
      : "Backend endpoint not configured",
    status: aiConfigured ? "CONFIGURED" : "UNAVAILABLE",
  },
  {
    title: "Testing Network Connection",
    detail: "Detecting public IP address",
    status: "CHECKING",
  },
  {
    title: "Preparing AI Assistant",
    detail: aiConfigured
      ? "Luna AI endpoint configured"
      : "Luna AI endpoint unavailable",
    status: aiConfigured ? "PREPARED" : "UNAVAILABLE",
  },
  {
    title: "Preparing User Interface",
    detail: "Finalizing portfolio experience",
    status: "READY",
  },
];

export default function SystemIntro({ onComplete }) {
  const reduceMotion = useReducedMotion();

  const [activeStage, setActiveStage] = useState(-1);
  const [stages, setStages] = useState(initialStages);
  const [publicIp, setPublicIp] = useState("");
  const [ipStatus, setIpStatus] = useState("CHECKING");
  const [humanConfirmed, setHumanConfirmed] = useState(false);
  const [phase, setPhase] = useState("loading");

  useEffect(() => {
    let cancelled = false;

    const updateStage = (index, updates = {}) => {
      if (cancelled) return;

      setActiveStage(index);

      if (Object.keys(updates).length) {
        setStages((current) =>
          current.map((stage, i) =>
            i === index ? { ...stage, ...updates } : stage,
          ),
        );
      }
    };

    const initialize = async () => {
      const interval = reduceMotion ? 180 : 650;

      updateStage(0);
      await wait(interval);
      if (cancelled) return;

      updateStage(1);
      await wait(interval);
      if (cancelled) return;

      updateStage(2, { status: "CHECKING" });

      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 7000);

      try {
        const response = await fetch("https://api.ipify.org?format=json", {
          signal: controller.signal,
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("IP lookup failed");
        }

        const data = await response.json();
        const ip = String(data?.ip || "").trim();

        if (!ip || ip.length > 64 || /\s/.test(ip)) {
          throw new Error("Invalid IP response");
        }

        if (!cancelled) {
          setPublicIp(ip);
          setIpStatus("CONNECTED");
          setStages((current) =>
            current.map((stage, index) =>
              index === 2
                ? {
                    ...stage,
                    detail: "Public IP address detected",
                    status: "CONNECTED",
                  }
                : stage,
            ),
          );
        }
      } catch {
        if (!cancelled) {
          setIpStatus("UNAVAILABLE");
          setStages((current) =>
            current.map((stage, index) =>
              index === 2
                ? {
                    ...stage,
                    detail: "Unable to retrieve public IP address",
                    status: "UNAVAILABLE",
                  }
                : stage,
            ),
          );
        }
      } finally {
        window.clearTimeout(timeout);
      }

      await wait(interval);
      if (cancelled) return;

      updateStage(3);
      await wait(interval);
      if (cancelled) return;

      updateStage(4);
      await wait(interval);
      if (cancelled) return;

      setActiveStage(5);
      setPhase("verification");
    };

    initialize();

    return () => {
      cancelled = true;
    };
  }, [reduceMotion]);

  // Move to welcome after human confirmation
  useEffect(() => {
    if (!humanConfirmed || phase !== "verification") return;

    setPhase("welcome");
  }, [humanConfirmed, phase]);

  // Open portfolio after welcome animation
  useEffect(() => {
    if (phase !== "welcome") return;

    const timer = window.setTimeout(onComplete, reduceMotion ? 500 : 4400);

    return () => window.clearTimeout(timer);
  }, [phase, onComplete, reduceMotion]);

  const progress =
    phase === "loading"
      ? Math.max(0, ((activeStage + 1) / stages.length) * 100)
      : 100;

  return (
    <motion.div
      className="system-intro"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.55 }}
      aria-live="polite"
    >
      <AnimatePresence mode="wait">
        {phase !== "welcome" ? (
          <motion.div
            className="system-intro-content"
            key="initialization"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: reduceMotion ? 0 : 0.45 }}
          >
            <div className="system-intro-brand">
              <img src="/images/ar-logo.svg" alt="AR" />
              <span>ADITYA RACHMAN</span>
            </div>

            <div className="system-intro-heading">
              <span className="system-intro-eyebrow">PORTFOLIO EXPERIENCE</span>
              <h1>
                {phase === "verification"
                  ? "System Ready"
                  : "Initializing System"}
              </h1>
              <p>
                {phase === "verification"
                  ? "One final step before entering"
                  : "Preparing your experience"}
              </p>
            </div>

            <div className="system-intro-progress">
              <div className="system-intro-progress-track">
                <motion.div
                  className="system-intro-progress-fill"
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: reduceMotion ? 0 : 0.35 }}
                />
              </div>
              <span>{Math.round(progress)}%</span>
            </div>

            <div className="system-intro-stages">
              {stages.map((stage, index) => {
                const completed = index < activeStage;
                const active = index === activeStage;
                const pending = index > activeStage;

                return (
                  <div
                    className={`system-intro-stage ${
                      completed ? "is-complete" : ""
                    } ${active ? "is-active" : ""} ${
                      pending ? "is-pending" : ""
                    }`}
                    key={stage.title}
                  >
                    <span className="system-intro-stage-indicator">
                      {completed ? "✓" : active ? "•" : "—"}
                    </span>

                    <div className="system-intro-stage-copy">
                      <strong>{stage.title}</strong>
                      <small>{stage.detail}</small>
                    </div>

                    <span className="system-intro-stage-status">
                      {completed
                        ? stage.status
                        : active
                          ? stage.status
                          : "WAITING"}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="system-intro-ip">
              <div>
                <span className="system-intro-ip-label">PUBLIC IP ADDRESS</span>
                <strong>
                  {publicIp ||
                    (ipStatus === "UNAVAILABLE"
                      ? "Unavailable"
                      : "Detecting...")}
                </strong>
              </div>
              <span
                className={`system-intro-ip-status ${
                  ipStatus === "CONNECTED" ? "is-online" : ""
                }`}
              >
                <span />
                {ipStatus}
              </span>
            </div>

            {phase === "verification" && (
              <motion.div
                className="system-intro-human"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.4 }}
              >
                <label className="system-intro-human-label">
                  <input
                    type="checkbox"
                    checked={humanConfirmed}
                    onChange={(event) =>
                      setHumanConfirmed(event.target.checked)
                    }
                  />
                  <span className="system-intro-human-check" />
                  <span>I'm human</span>
                </label>
                <small>Confirm to continue to the portfolio.</small>
              </motion.div>
            )}

            <span className="system-intro-footer">
              {phase === "verification"
                ? "HUMAN VERIFICATION REQUIRED"
                : "SYSTEM INITIALIZATION · PLEASE WAIT"}
            </span>
          </motion.div>
        ) : (
          <motion.div
            className="system-intro-welcome"
            key="welcome"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: reduceMotion ? 0 : 0.8 }}
          >
            <span className="system-intro-welcome-line" />
            <h1>Welcome</h1>
            <p>to Aditya Rachman's Portfolio</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
