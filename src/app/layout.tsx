import type { Metadata } from "next";
import localFont from "next/font/local";
import { ArrowUpRight } from "lucide-react";
import { NavBar } from "@/components/NavBar";
import { Brand } from "@/components/Brand";
import "./globals.css";

const fraunces = localFont({
  src: [
    { path: "./fonts/fraunces-medium.woff2", style: "normal", weight: "500" },
  ],
  display: "swap",
  variable: "--font-fraunces",
});

export const metadata: Metadata = {
  title: "AIBao | Accelerating Local Intelligence",
  description: "AIBao contributes open-source models and high-fidelity quantization for local AI.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={fraunces.variable}>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <NavBar />
        {children}
        <footer className="footer">
          <div className="wrap footer-inner">
            <Brand />
            <p>© {new Date().getFullYear()} AIBao LLC</p>
            <a href="https://huggingface.co/moxin-org" target="_blank" rel="noopener noreferrer">Hugging Face <ArrowUpRight size={14} /></a>
            <a href="https://github.com/moxin-org" target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={14} /></a>
          </div>
        </footer>
      </body>
    </html>
  );
}
