"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, X } from "lucide-react";

export const ToastContext = createContext(null);

const MAX_TOASTS = 4;
const DEFAULT_DURATION = 3000;

const styles = {
  success: {
    card: "bg-[#22b14c] shadow-[0_12px_28px_-8px_rgba(20,120,50,0.55)]",
    iconText: "text-[#22b14c]",
    subtitle: "text-white/80",
    track: "bg-black/10",
    fill: "bg-white/70",
  },
  error: {
    card: "bg-[#e5484d] shadow-[0_12px_28px_-8px_rgba(160,30,35,0.55)]",
    iconText: "text-[#e5484d]",
    subtitle: "text-white/80",
    track: "bg-black/10",
    fill: "bg-white/70",
  },
};

function ToastItem({ toast, onDismiss }) {
  const s = styles[toast.type] ?? styles.success;
  const remaining = useRef(toast.duration);
  const startedAt = useRef(Date.now());
  const timer = useRef(null);
  const [paused, setPaused] = useState(false);
  const hasSubtitle = Boolean(toast.subtitle);

  const startTimer = () => {
    startedAt.current = Date.now();
    timer.current = setTimeout(() => onDismiss(toast.id), remaining.current);
  };

  useEffect(() => {
    startTimer();
    return () => clearTimeout(timer.current);
  }, []);

  const handleEnter = () => {
    clearTimeout(timer.current);
    remaining.current -= Date.now() - startedAt.current;
    setPaused(true);
  };

  const handleLeave = () => {
    setPaused(false);
    startTimer();
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 28, scale: 0.96 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94, y: -6 }}
      transition={{ type: "spring", stiffness: 420, damping: 32 }}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      role="status"
      className={`pointer-events-auto relative ml-auto flex w-fit max-w-full items-center gap-3 overflow-hidden py-2.5 pl-3 pr-3.5 text-white ${
        hasSubtitle ? "rounded-3xl" : "rounded-full"
      } ${s.card}`}
    >
      <span
        aria-hidden="true"
        className="toast-blink pointer-events-none absolute inset-0 bg-white/25"
        style={{ animationPlayState: paused ? "paused" : "running" }}
      />

      <div className="relative grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white">
        {toast.type === "error" ? (
          <X size={14} strokeWidth={3.2} className={s.iconText} />
        ) : (
          <Check size={14} strokeWidth={3.2} className={s.iconText} />
        )}
      </div>

      <div className="relative min-w-0">
        <p className="truncate text-[13.5px] font-semibold leading-tight">
          {toast.title}
        </p>
        {hasSubtitle && (
          <p className={`mt-0.5 truncate text-[11.5px] leading-tight ${s.subtitle}`}>
            {toast.subtitle}
          </p>
        )}
      </div>

      {toast.actions.length > 0 && (
        <div className="relative flex shrink-0 items-center gap-3.5 pl-1">
          {toast.actions.map((a) => (
            <button
              key={a.label}
              type="button"
              onClick={() => {
                a.onClick();
                onDismiss(toast.id);
              }}
              className="text-[13px] font-bold text-white transition-opacity hover:opacity-80"
            >
              {a.label}
            </button>
          ))}
        </div>
      )}

      <button
        type="button"
        aria-label="Close notification"
        onClick={() => onDismiss(toast.id)}
        className="relative shrink-0 rounded-full p-0.5 text-white/80 transition-colors hover:bg-white/20 hover:text-white"
      >
        <X size={16} strokeWidth={2.5} />
      </button>

      <div className={`absolute bottom-0 left-0 right-0 h-[2px] ${s.track}`}>
        <div
          className={`toast-progress h-full w-full ${s.fill}`}
          style={{
            animationDuration: `${toast.duration}ms`,
            animationPlayState: paused ? "paused" : "running",
          }}
        />
      </div>
    </motion.div>
  );
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const counter = useRef(0);

  const dismiss = useCallback((id) => {
    setToasts((list) => list.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    ({
      type = "success",
      title,
      subtitle = "",
      duration = DEFAULT_DURATION,
      action = null,
      actions = [],
    }) => {
      counter.current += 1;
      const id = counter.current;
      const allActions = action ? [action, ...actions] : actions;
      setToasts((list) =>
        [
          ...list,
          { id, type, title, subtitle, duration, actions: allActions },
        ].slice(-MAX_TOASTS)
      );
      return id;
    },
    []
  );

  const clearAll = useCallback(() => setToasts([]), []);

  const value = useMemo(
    () => ({
      showToast,
      dismiss,
      clearAll,
      signInSuccess: (name, subtitle = "") =>
        showToast({
          type: "success",
          title: name ? `Welcome back, ${name}!` : "Welcome back!",
          subtitle,
        }),
      signInError: (message = "Invalid email or password.") =>
        showToast({ type: "error", title: message }),
      signOutSuccess: () =>
        showToast({ type: "success", title: "Signed out safely" }),
      signOutError: (message = "Could not sign out. Try again.") =>
        showToast({ type: "error", title: message }),
    }),
    [showToast, dismiss, clearAll]
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <style>{`
        @keyframes toast-shrink {
          from { transform: scaleX(1); }
          to { transform: scaleX(0); }
        }
        @keyframes toast-blink {
          0%, 100% { opacity: 0; }
          50% { opacity: 1; }
        }
        .toast-progress {
          transform-origin: left center;
          animation-name: toast-shrink;
          animation-timing-function: linear;
          animation-fill-mode: forwards;
        }
        .toast-blink {
          opacity: 0;
          animation: toast-blink 0.5s ease-in-out 2;
        }
      `}</style>
      <div className="pointer-events-none fixed right-4 top-20 z-[100] flex w-[calc(100vw-2rem)] max-w-[420px] flex-col items-end gap-2">
        <AnimatePresence initial={false}>
          {toasts.map((t) => (
            <ToastItem key={t.id} toast={t} onDismiss={dismiss} />
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}