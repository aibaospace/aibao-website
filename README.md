# AIBao Website

Marketing website for AIBao LLC, built with Next.js App Router. The site presents AIBao's work on local model deployment, GGUF quantization, open-source model contributions through Moxin Org, and contact pathways for collaboration.

## Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Framer Motion
- Lucide React

## Routes

- `/` - Landing page with hero, model showcase, research highlights, and CTA
- `/contact` - External community links and direct contact information

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Project Structure

```text
src/
  app/
    layout.tsx
    page.tsx
    contact/page.tsx
    globals.css
  components/
    HeroSection.tsx
    ModelShowcase.tsx
    ResearchSection.tsx
    CTASection.tsx
    NavBar.tsx
    BentoCard.tsx
    TerminalBlock.tsx
  lib/
    utils.ts
public/
  aibao_logo_*.png
  CNAME
```

## Notes

- Styling and theme tokens live in `src/app/globals.css`.
- The homepage is assembled from reusable section components in `src/components`.
- Public assets, logos, and deployment-related static files live in `public`.

## Deployment

This app can be deployed anywhere that supports Next.js. The repository also includes `public/CNAME`, which suggests support for a custom domain setup on static hosting workflows.
