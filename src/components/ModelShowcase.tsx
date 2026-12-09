import { ArrowUpRight, Blocks, Brain, Layers3, Network } from "lucide-react";
import { BentoCard } from "./BentoCard";

const models = [
  {
    title: "Moxin-7B-LLM",
    description: "Our flagship open-source foundation model from the Moxin family.",
    tags: ["Foundation", "Open science"],
    href: "https://huggingface.co/moxin-org",
    icon: Blocks,
  },
  {
    title: "Kimi-K2-Thinking",
    description: "A reasoning model packaged in GGUF for local inference.",
    tags: ["Reasoning", "GGUF"],
    href: "https://huggingface.co/moxin-org/Kimi-K2-Thinking-Moxin-GGUF",
    icon: Brain,
  },
  {
    title: "DeepSeek-V3",
    description: "Extreme quantization for DeepSeek’s 671B-parameter model.",
    tags: ["671B", "GGUF"],
    href: "https://huggingface.co/moxin-org/DeepSeek-V3-Moxin-GGUF",
    icon: Layers3,
  },
  {
    title: "GLM-4.6 & MiniMax",
    description: "Local deployment across mixture-of-experts architectures.",
    tags: ["MoE", "Quantization"],
    href: "https://huggingface.co/moxin-org",
    icon: Network,
  },
];

export function ModelShowcase() {
  return (
    <section id="models" className="models section-band" aria-labelledby="models-title">
      <div className="wrap">
        <div className="section-heading">
          <div>
            <h2 id="models-title">Model releases</h2>
            <p>As a core contributor to the <a className="inline-link" href="https://github.com/moxin-org">Moxin Organization</a>, we build open models and high-fidelity GGUF quantizations.</p>
          </div>
          <a className="text-link" href="https://huggingface.co/collections/moxin-org/moxin-gguf" target="_blank" rel="noopener noreferrer">All models <ArrowUpRight size={17} /></a>
        </div>
        <div className="model-grid">{models.map(model => <BentoCard key={model.title} {...model} />)}</div>
      </div>
    </section>
  );
}
