"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Github } from "lucide-react";
import { Brand } from "./Brand";

export function NavBar() {
  const pathname = usePathname();
  return (
    <header className="masthead">
      <div className="wrap header-inner">
        <Brand />
        <nav aria-label="Main navigation">
          <Link href="/#models">Models</Link>
          <Link href="/#research">Research</Link>
          <Link href="/contact" aria-current={pathname === "/contact" ? "page" : undefined}>Contact</Link>
          <a className="github-link" href="https://github.com/moxin-org" target="_blank" rel="noopener noreferrer" aria-label="Moxin on GitHub">
            <Github size={16} /> <span>GitHub</span> <ArrowUpRight size={14} />
          </a>
        </nav>
      </div>
    </header>
  );
}
