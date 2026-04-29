# Wensbridge International — Corporate Website

Production-ready Next.js 15+ website for **Wensbridge International Pvt Ltd**.

## Quick Start

```bash
npm install
cp .env.example .env.local   # Fill in values
npm run dev                   # http://localhost:3000
```

## Key Environment Variables

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URL (https://wensbridge.in) |
| `RESEND_API_KEY` | Resend API key for contact form email delivery |
| `CONTACT_EMAIL_TO` | Email to receive form submissions |
| `CONTACT_EMAIL_FROM` | Verified sender email (Resend) |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp number without + (e.g. 919876543210) |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 Measurement ID |

See `.env.example` for the full list.

## Deploy to Vercel

```bash
npm install -g vercel
vercel
```

## Before Going Live

Run: `grep -r "TODO: REPLACE_WITH_REAL_DATA" src/`

Replace all placeholder data:
- Company CIN, GSTIN, MahaRERA reg no. in `src/lib/constants.ts`
- Leadership team photos/bios in `src/app/(marketing)/about/page.tsx`
- Project RERA numbers and real images in `src/lib/data.ts`
- Google Maps embeds in `src/app/(marketing)/contact/page.tsx`

## Project Structure

```
src/app/(marketing)/    All marketing pages (home, about, services, etc.)
src/app/(legal)/        Legal pages (privacy, terms, disclaimer, cookies)
src/app/api/            API routes (contact form, newsletter)
src/components/         Reusable components
src/lib/                Constants, data, SEO helpers, types
```

## Adding Projects / Insights

Add entries to `src/lib/data.ts` — pages are statically generated via `generateStaticParams()`.
