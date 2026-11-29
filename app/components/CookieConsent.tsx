"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

/* Cookie consent for credentia.site.
   - Vercel Web Analytics is cookieless, so it runs for everyone.
   - Microsoft Clarity sets cookies, so it only loads after "Accept all".
   The choice is stored in localStorage (not a cookie) for 12 months.
   Footer "Cookie settings" reopens this banner via OPEN_EVENT. */

const KEY = "credentia-cookie-consent";
const MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;
const CLARITY_ID = "xahxn1qvo4";
export const OPEN_EVENT = "credentia:open-cookie-settings";

type Choice = "all" | "necessary";

function readChoice(): Choice | null {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { choice?: Choice; at?: number };
    if (!parsed.choice || !parsed.at || Date.now() - parsed.at > MAX_AGE_MS) return null;
    return parsed.choice;
  } catch {
    return null;
  }
}

function saveChoice(choice: Choice) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify({ choice, at: Date.now() }));
  } catch {
    /* storage blocked: the banner will simply show again next visit */
  }
}

function loadClarity() {
  const w = window as unknown as { clarity?: unknown };
  if (w.clarity || document.getElementById("ms-clarity")) return;
  /* Standard Clarity loader, injected only after consent. */
  (function (c: Record<string, unknown>, l: Document, a: string, r: string, i: string) {
    c[a] =
      c[a] ||
      function (...args: unknown[]) {
        const fn = c[a] as { q?: unknown[] };
        (fn.q = fn.q || []).push(args);
      };
    const t = l.createElement(r) as HTMLScriptElement;
    t.async = true;
    t.id = "ms-clarity";
    t.src = "https://www.clarity.ms/tag/" + i;
    const y = l.getElementsByTagName(r)[0];
    y.parentNode?.insertBefore(t, y);
  })(window as unknown as Record<string, unknown>, document, "clarity", "script", CLARITY_ID);
}

export default function CookieConsent() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const choice = readChoice();
    if (choice === "all") loadClarity();
    /* Show after first paint so the banner never blocks the page from rendering. */
    const timer = !choice ? window.setTimeout(() => setOpen(true), 400) : undefined;
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, reopen);
    return () => {
      if (timer) window.clearTimeout(timer);
      window.removeEventListener(OPEN_EVENT, reopen);
    };
  }, []);

  const choose = (choice: Choice) => {
    const before = readChoice();
    saveChoice(choice);
    setOpen(false);
    if (choice === "all") {
      loadClarity();
    } else if (before === "all") {
      /* Clarity was running: tell it to stop and reload so no script stays loaded. */
      const w = window as unknown as { clarity?: (...a: unknown[]) => void };
      try {
        w.clarity?.("consent", false);
      } catch {
        /* ignore */
      }
      window.location.reload();
    }
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie choices"
      className="fixed inset-x-3 bottom-3 sm:inset-x-auto sm:right-5 sm:bottom-5 sm:max-w-[420px] z-[60] bg-white border border-[#ececec] rounded-[20px] p-5 text-[#232323]"
    >
      <p className="font-medium tracking-[-0.02em] text-[15px] mb-2">Cookies on Credentia</p>
      <p className="text-[#505050] leading-[1.6] text-[13px] mb-4">
        We use one optional tool, Microsoft Clarity, to see where people get stuck on the site. It
        sets cookies, so it only runs if you say yes. Our page counter (Vercel Analytics) sets no
        cookies. Read the{" "}
        <Link href="/cookies" className="underline underline-offset-2 hover:text-[#6F00ED]">
          cookie policy
        </Link>
        .
      </p>
      <div className="flex flex-col sm:flex-row gap-2">
        <button
          type="button"
          onClick={() => choose("all")}
          className="flex-1 bg-[#6F00ED] text-white font-medium rounded-full px-4 py-2.5 text-[13px] hover:bg-[#5a00c2] transition-colors"
        >
          Accept all
        </button>
        <button
          type="button"
          onClick={() => choose("necessary")}
          className="flex-1 border border-[#e0e0e0] font-medium rounded-full px-4 py-2.5 text-[13px] hover:border-[#ccbaf8] hover:bg-[#f9f5ff] transition-colors"
        >
          Necessary only
        </button>
      </div>
    </div>
  );
}

export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
      className={className}
    >
      Cookie settings
    </button>
  );
}
