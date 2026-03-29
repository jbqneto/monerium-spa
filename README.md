# Monerium Bridge SPA

Public-facing SPA built with Next.js 16 and App Router.

## What is included

- Landing page for the Monerium integration project
- Privacy Policy page
- Terms of Service page
- Vercel-friendly setup
- Structure ready for future expansion into an admin area

## Stack

- Next.js 16.2.1
- React 19
- TypeScript
- App Router

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run start
```

## Deploy to Vercel

Vercel automatically detects Next.js projects. You can either:

1. Push this project to GitHub and import it into Vercel
2. Or deploy from the CLI:

```bash
npm i -g vercel
vercel
vercel --prod
```

## Before production

Replace the following placeholders:

- `https://your-domain.example` in metadata, sitemap, and robots files
- legal contact information in the privacy policy and terms pages
- any product copy you want to customize for your public positioning

## Suggested V2

- Authentication
- Admin dashboard
- Execution history
- Environment controls
- User onboarding
- Contact form / waitlist
