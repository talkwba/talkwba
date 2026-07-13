# TalkWBA

An independent, mobile-first West Bromwich Albion news platform built with Next.js, TypeScript and Tailwind CSS.

## Run locally

1. Install Node.js 20+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and set the public URL if needed.
4. Run `npm run dev`.

## Content management

Initial content lives in `data/articles.ts`, giving the site a simple, typed editorial model without a database. Each article has a slug, metadata, image, body, breaking flag and optional transfer status. Replace this module with a headless CMS (such as Sanity, Contentful or a custom database) when editors need a browser-based workflow; the page components are already designed around this article shape.

## Deploy

Import the repository into Vercel, set `NEXT_PUBLIC_SITE_URL=https://talkwba.co.uk`, and deploy. The project includes dynamic metadata, Open Graph/Twitter cards, JSON-LD news structured data, sitemap and robots configuration.
