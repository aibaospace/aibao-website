import { ArrowDown, ArrowRight } from "lucide-react";
import { WeightPlot } from "./WeightPlot";

export function HeroSection() {
  return (
    <section className="wrap hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">Open-source AI research</p>
        <h1 id="hero-title">Open models.<br />Local inference.</h1>
        <p className="hero-description">
          We quantize models like DeepSeek, Kimi, and Qwen so you can run them on your own hardware.
        </p>
        <div className="hero-actions">
          <a className="button" href="#models">Explore models <ArrowDown size={17} /></a>
          <a className="text-link" href="#research">Our research <ArrowRight size={17} /></a>
        </div>
      </div>
      <WeightPlot />
    </section>
  );
}
