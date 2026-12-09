import { ArrowUpRight } from "lucide-react";

const papers = [
  {
    id: "2608.13681",
    title: "Fine-Tuning Qwen3-27B for C-to-Rust Code Translation: A Three-Stage Curriculum of Pretraining, Debugging-Aware SFT, and Task-Specific SFT",
    submitted: "2026-08-13",
    aibaoAuthor: "Haochen Zeng",
  },
  {
    id: "2512.22208",
    title: "Open-Source Multimodal Moxin Models with Moxin-VLM and Moxin-VLA",
    submitted: "2025-12-22",
    aibaoAuthor: "Yanzhi Wang",
  },
  {
    id: "2412.06845",
    title: "7B Fully Open Source Moxin-LLM/VLM – From Pretraining to GRPO-based Reinforcement Learning Enhancement",
    submitted: "2024-12-08",
    aibaoAuthor: "Yanzhi Wang",
  },
];

const displayDate = new Intl.DateTimeFormat("en", {
  month: "short", day: "numeric", year: "numeric", timeZone: "UTC",
});

export function ResearchSection() {
  return (
    <section id="research" className="wrap research" aria-labelledby="research-title">
      <h2 id="research-title">Research papers</h2>
      <ul className="paper-list">
        {papers.map(paper => (
          <li key={paper.id}>
            <a className="paper" href={`https://arxiv.org/abs/${paper.id}`} target="_blank" rel="noopener noreferrer">
              <div>
                <p className="paper-id">
                  <time dateTime={paper.submitted}>{displayDate.format(new Date(paper.submitted))}</time>
                  <span>arXiv:{paper.id}</span>
                </p>
                <h3>{paper.title}</h3>
                <p className="paper-credit">AIBao co-author · {paper.aibaoAuthor}</p>
              </div>
              <ArrowUpRight size={19} className="card-arrow" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
