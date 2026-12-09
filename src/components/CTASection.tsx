import { ArrowUpRight } from "lucide-react";
import { TerminalBlock } from "./TerminalBlock";

export function CTASection() {
  return (
    <section className="wrap deploy-wrap" aria-labelledby="deploy-title">
      <div className="deploy">
        <div>
          <h2 id="deploy-title">Run a model locally.</h2>
          <p>Download the Moxin-7B series or explore our GGUF models on Hugging Face.</p>
          <a className="text-link" href="https://huggingface.co/moxin-org" target="_blank" rel="noopener noreferrer">View the Moxin collection <ArrowUpRight size={16} /></a>
        </div>
        <TerminalBlock command="huggingface-cli download moxin-org/Kimi-K2-Thinking-Moxin-GGUF" />
      </div>
    </section>
  );
}
