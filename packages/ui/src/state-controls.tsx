"use client";

import { useEffect, useState } from "react";

const CONSENT_COOKIE = "corporate_poc_consent";
const THEME_KEY = "corporate_poc_theme";

function readConsent(): boolean {
  return document.cookie
    .split(";")
    .some((cookie) => cookie.trim().startsWith(`${CONSENT_COOKIE}=`));
}

function readHighContrast(): boolean {
  return window.localStorage.getItem(THEME_KEY) === "contrast";
}

export function StateControls() {
  const [consent, setConsent] = useState(false);
  const [highContrast, setHighContrast] = useState(false);

  useEffect(() => {
    function syncBrowserState() {
      const nextHighContrast = readHighContrast();

      setConsent(readConsent());
      setHighContrast(nextHighContrast);
      document.documentElement.dataset.theme = nextHighContrast
        ? "contrast"
        : "default";
    }

    const frame = window.requestAnimationFrame(syncBrowserState);
    window.addEventListener("storage", syncBrowserState);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("storage", syncBrowserState);
    };
  }, []);

  function toggleConsent() {
    if (consent) {
      document.cookie = `${CONSENT_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax`;
      setConsent(false);
      return;
    }

    document.cookie = `${CONSENT_COOKIE}=accepted; Path=/; Max-Age=86400; SameSite=Lax`;
    setConsent(true);
  }

  function toggleContrast() {
    const nextValue = !highContrast;
    const theme = nextValue ? "contrast" : "default";

    window.localStorage.setItem(THEME_KEY, theme);
    document.documentElement.dataset.theme = theme;
    setHighContrast(nextValue);
  }

  return (
    <aside className="state-controls" aria-labelledby="state-test-title">
      <div>
        <p className="eyebrow">Cross-app state test</p>
        <h2 id="state-test-title">Browser state should survive navigation</h2>
        <p>
          Toggle these values, visit Careers, and return. Both applications read
          the same same-origin cookie and local storage values.
        </p>
      </div>
      <div className="state-controls__actions">
        <button className="button button--secondary" onClick={toggleConsent}>
          Consent: {consent ? "accepted" : "not set"}
        </button>
        <button className="button button--secondary" onClick={toggleContrast}>
          Contrast: {highContrast ? "high" : "default"}
        </button>
      </div>
    </aside>
  );
}
