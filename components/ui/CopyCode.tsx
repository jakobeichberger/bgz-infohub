"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";

/**
 * Code-Block mit Kopier-Schaltfläche (Befehle, Adressen).
 * Sprache der Beschriftung über den Pfad (/en/…), wie im Rest der Site.
 */
export function CopyCode({ text }: { text: string }) {
  const pathname = usePathname();
  const isEN = pathname.startsWith("/en/") || pathname === "/en";
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback für Browser ohne Clipboard-API
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  const label = copied ? (isEN ? "Copied" : "Kopiert") : isEN ? "Copy" : "Kopieren";

  return (
    <div className="my-3 flex items-start gap-2 rounded-lg border border-border-app bg-code-bg p-2 pl-3">
      <code className="flex-1 min-w-0 py-1.5 font-mono text-[13px] leading-relaxed text-txt break-all whitespace-pre-wrap">
        {text}
      </code>
      <button
        type="button"
        onClick={copy}
        className="flex-shrink-0 min-h-[44px] min-w-[44px] px-3 rounded-md border border-border-app bg-card text-xs font-semibold text-primary hover:bg-hover-bg transition-colors"
        aria-label={isEN ? `Copy: ${text}` : `Kopieren: ${text}`}
      >
        {label}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? (isEN ? "Copied to clipboard" : "In die Zwischenablage kopiert") : ""}
      </span>
    </div>
  );
}
