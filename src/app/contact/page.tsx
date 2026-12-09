import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = { title: "Contact | AIBao" };

export default function ContactPage() {
  return (
    <main id="main" className="wrap contact-page">
      <h1>Contact AIBao</h1>
      <p className="contact-intro">Reach the team directly, or join the conversation about our models.</p>
      <div className="contact-grid">
        <section aria-labelledby="team-title">
          <h2 id="team-title">Contact the team</h2>
          <a className="contact-row" href="mailto:piu93593@gmail.com">
            <span><small>Research scientist</small>Pu Zhao</span><ArrowUpRight size={20} />
          </a>
          <a className="contact-row" href="mailto:hzeng49@gmail.com">
            <span><small>Project manager</small>Haochen Zeng</span><ArrowUpRight size={20} />
          </a>
        </section>
        <section aria-labelledby="community-title">
          <h2 id="community-title">Community</h2>
          <a className="contact-row" href="https://huggingface.co/moxin-org" target="_blank" rel="noopener noreferrer">
            <span><small>Models and discussions</small>Hugging Face</span><ArrowUpRight size={20} />
          </a>
          <a className="contact-row" href="https://github.com/moxin-org" target="_blank" rel="noopener noreferrer">
            <span><small>Code and contributions</small>GitHub</span><ArrowUpRight size={20} />
          </a>
        </section>
      </div>
    </main>
  );
}
