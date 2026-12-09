"use client";

import { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";

export function TerminalBlock({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);

  async function copyCommand() {
    await navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="terminal">
      <div className="terminal-bar">
        <span><Terminal size={16} /> Terminal</span>
        <button onClick={copyCommand} aria-label="Copy command" title="Copy command">
          {copied ? <Check size={16} /> : <Copy size={16} />}
        </button>
        <span className="sr-only" aria-live="polite">{copied ? "Command copied" : ""}</span>
      </div>
      <code><span aria-hidden="true">$ </span>{command}</code>
    </div>
  );
}
