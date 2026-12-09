import type { LucideIcon } from "lucide-react";
import { ArrowUpRight } from "lucide-react";

interface BentoCardProps {
  title: string;
  description: string;
  tags: string[];
  href: string;
  icon: LucideIcon;
}

export function BentoCard({ title, description, tags, href, icon: Icon }: BentoCardProps) {
  return (
    <a className="model-card" href={href} target="_blank" rel="noopener noreferrer">
      <div className="card-tools">
        <Icon className="model-icon" size={25} strokeWidth={1.55} />
        <ArrowUpRight className="card-arrow" size={18} aria-hidden="true" />
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
      <ul className="tags" aria-label="Model characteristics">
        {tags.map(tag => <li key={tag}>{tag}</li>)}
      </ul>
    </a>
  );
}
