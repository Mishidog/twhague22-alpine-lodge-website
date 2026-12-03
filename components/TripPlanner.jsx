"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Check, Copy, RotateCcw, Send, Sparkles } from "lucide-react";

const STORAGE_KEY = "al-trip-planner-messages";

const starters = [
  "Plan a two-night Davis weekend with waterfalls and good food.",
  "We are coming for skiing and want to keep lodging costs down.",
  "What can we do with a dog near Davis, WV?",
  "Give me a rainy-day plan around Davis and Thomas."
];

const initialMessage = {
  role: "assistant",
  content:
    "Tell me what kind of trip you have in mind — waterfalls, skiing, biking, a rainy day, or traveling with a dog — and I will map out a Davis-area plan with Alpine Lodge as your base. For live dates and current room rates, use the direct booking page."
};

export function TripPlanner() {
  const [messages, setMessages] = useState([initialMessage]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [lastPrompt, setLastPrompt] = useState("");
  const listRef = useRef(null);

  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setMessages(parsed);
        }
      }
    } catch {
      // Ignore storage access failures.
    }
  }, []);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch {
      // Ignore storage access failures.
    }
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const canSend = useMemo(() => input.trim().length > 0 && !loading, [input, loading]);
  const hasConversation = messages.length > 1;

  async function sendMessage(text = input) {
    const prompt = text.trim();
    if (!prompt || loading) return;
    setLastPrompt(prompt);
    const next = [...messages, { role: "user", content: prompt }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const response = await fetch("/api/trip-planner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: next.map(({ role, content }) => ({ role, content }))
        })
      });
      const data = await response.json();
      if (!response.ok) {
        const replyParts = [data.error, data.reply].filter(Boolean).join("\n\n");
        setMessages([
          ...next,
          {
            role: "assistant",
            isError: true,
            content:
              replyParts ||
              "Could not reach the live planner right now. Try again or explore our curated Trip Guides."
          }
        ]);
      } else {
        setMessages([...next, { role: "assistant", content: data.reply }]);
      }
    } catch {
      setMessages([
        ...next,
        {
          role: "assistant",
          isError: true,
          content:
            "Could not reach the trip planner right now. Start with Blackwater Falls (~5 min), downtown Davis (~2 min), Thomas (~10 min), and Canaan Valley (~15 min), or try your question again."
        }
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleClear() {
    setMessages([initialMessage]);
    setLastPrompt("");
    setCopied(false);
    try {
      window.sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage access failures.
    }
  }

  async function handleCopy() {
    const transcript = messages
      .map((m) => `${m.role === "user" ? "You" : "Alpine Lodge Planner"}:\n${m.content}`)
      .join("\n\n");
    try {
      await navigator.clipboard.writeText(transcript);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable.
    }
  }

  return (
    <div className="planner-shell">
      <div className="planner-sidebar">
        <h2>Build the day around your priorities.</h2>
        <p className="planner-sidebar-note">
          Pick a starting prompt or type your own question below.
        </p>
        <div className="starter-stack">
          {starters.map((starter) => (
            <button
              key={starter}
              type="button"
              disabled={loading}
              onClick={() => sendMessage(starter)}
            >
              <Sparkles aria-hidden="true" size={16} />
              <span>{starter}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="planner-chat">
        <div className="planner-toolbar">
          <span className="planner-status">Davis &amp; Tucker County Itinerary Helper</span>
          <div className="planner-toolbar-actions">
            {hasConversation && (
              <>
                <button type="button" className="planner-tool-btn" onClick={handleCopy}>
                  {copied ? <Check aria-hidden="true" size={15} /> : <Copy aria-hidden="true" size={15} />}
                  <span>{copied ? "Copied" : "Copy plan"}</span>
                </button>
                <button type="button" className="planner-tool-btn" onClick={handleClear}>
                  <RotateCcw aria-hidden="true" size={15} />
                  <span>Clear</span>
                </button>
              </>
            )}
          </div>
        </div>
        <div
          ref={listRef}
          className="message-list"
          role="log"
          aria-live="polite"
          aria-relevant="additions text"
        >
          {messages.map((message, index) => (
            <div
              key={`${message.role}-${index}`}
              className={`message message-${message.role} ${message.isError ? "message-error" : ""}`.trim()}
            >
              <p>{message.content}</p>
              {message.isError && lastPrompt && (
                <button
                  type="button"
                  className="planner-retry-btn"
                  disabled={loading}
                  onClick={() => sendMessage(lastPrompt)}
                >
                  Try again
                </button>
              )}
            </div>
          ))}
          {loading && (
            <div className="message message-assistant message-loading">
              Mapping out your Davis plan&hellip;
            </div>
          )}
        </div>
        <form
          className="planner-form"
          onSubmit={(event) => {
            event.preventDefault();
            if (canSend) sendMessage();
          }}
        >
          <label htmlFor="planner-input" className="sr-only">
            Ask the Alpine Lodge trip planner
          </label>
          <input
            id="planner-input"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Ask for a weekend plan, ski trip, dog-friendly route, or rainy-day ideas"
          />
          <button type="submit" disabled={!canSend} aria-label="Send message">
            <Send aria-hidden="true" size={18} />
          </button>
        </form>
      </div>
    </div>
  );
}
