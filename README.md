# Shivangi Tawar — Portfolio

Personal portfolio for **Shivangi Tawar** — Cybersecurity Engineer & AI/IoT Researcher.

Built with Next.js 14, Tailwind CSS, Framer Motion, and Lucide icons.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Contact form

Messages from **Let's Work Together** are sent straight to `shivangitawar@gmail.com` (no database).

The first time someone submits the form, FormSubmit emails that inbox with an activation link. Click it once. After that, every new message lands in Gmail.

## Before you deploy

1. Replace the resume PDF in `public/`
2. Drop new certificate scans into `public/certs/` (same filenames) — the flip cards pick them up automatically
3. Swap the expertise images in `public/expertise/` when the concepts change
4. Keep the Journey list in `lib/site.ts` in sync with LinkedIn
5. Deploy on Vercel

## Stack

- Next.js 14 (App Router)
- Tailwind CSS + CSS design tokens
- Framer Motion
- Lucide React
- FormSubmit (email delivery)
