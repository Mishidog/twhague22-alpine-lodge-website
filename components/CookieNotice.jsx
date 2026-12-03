"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const STORAGE_KEY = "al-cookie-consent";
export const CONSENT_EVENT = "al-cookie-consent-change";
export const CONSENT_OPEN_EVENT = "al-cookie-consent-open";

export function getCookieConsent() {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export function openCookiePreferences() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(CONSENT_OPEN_EVENT));
}

export function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!getCookieConsent()) {
      setVisible(true);
    }

    const handleOpen = () => setVisible(true);
    window.addEventListener(CONSENT_OPEN_EVENT, handleOpen);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, handleOpen);
  }, []);

  const choose = (value) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // Storage unavailable; the notice will show again next visit.
    }
    window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: value }));
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="cookie-notice" role="region" aria-label="Privacy and analytics preferences">
      <p>
        Alpine Lodge does not use advertising or tracking cookies. Choose whether to allow
        cookieless visit counts.{" "}
        <Link href="/privacy">Privacy &amp; Cookies</Link>
      </p>
      <div className="cookie-notice-actions">
        <button
          type="button"
          className="cookie-btn-secondary"
          onClick={() => choose("declined")}
        >
          Decline
        </button>
        <button
          type="button"
          className="cookie-btn-primary"
          onClick={() => choose("accepted")}
        >
          Accept
        </button>
      </div>
    </div>
  );
}
