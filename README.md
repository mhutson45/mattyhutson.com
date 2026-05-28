# Matty Hutson — Personal Website

Static site built with [Astro](https://astro.build) + Tailwind CSS.

---

## Local development

```bash
npm install
npm run dev       # starts dev server at http://localhost:4321
```

## Build

```bash
npm run build     # outputs to /dist
npm run preview   # preview the built site locally
```

---

## Deployment — Cloudflare Pages

1. Push this repo to GitHub.
2. Log in to [Cloudflare Pages](https://pages.cloudflare.com) and click **Create a project → Connect to Git**.
3. Select your GitHub repo.
4. Set the build settings:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Node.js version:** 18 (or 20)
5. Click **Save and Deploy**.

Cloudflare will assign a `*.pages.dev` URL (e.g. `mattyhutson.pages.dev`).

### DNS — pointing mattyhutson.com at Cloudflare Pages

Add these two CNAME records in your DNS provider (or Cloudflare DNS):

| Type  | Name | Target                  |
|-------|------|-------------------------|
| CNAME | @    | mattyhutson.pages.dev   |
| CNAME | www  | mattyhutson.pages.dev   |

> **Keep Squarespace live until DNS cutover is verified.** Only point DNS after confirming the Cloudflare Pages build is working correctly. DNS propagation can take up to 48 hours.

---

## Before going live — replace these placeholders

| Placeholder | File | What to do |
|---|---|---|
| `/public/images/0.5-album-cover.jpg` | `src/pages/index.astro` | Drop real image in `/public/images/` |
| `/public/images/matty-photo.jpg` | `src/pages/me.astro` | Drop real photo in `/public/images/` |
| `/public/images/website-thumbnail.jpg` | Used as OG image | Drop 1200×630 thumbnail in `/public/images/` |
| `YOUTUBE_VIDEO_ID` | `src/pages/me.astro` | Replace with real YouTube video ID (e.g. `dQw4w9WgXcQ`) |
| `USERNAME` (Buttondown) | `src/components/MailingListForm.astro` | Replace with your Buttondown username |
| `YOUR_FORM_ID` (Formspree) | `src/components/ContactForm.astro` | Create a free account at [formspree.io](https://formspree.io), copy your form ID |
