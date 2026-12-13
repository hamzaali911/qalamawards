# Qalam Awards

Source code for [qalamawards.org](https://qalamawards.org), the website of the Qalam Awards,
a book award for independent publishers, self-published authors, small presses, and university
presses worldwide.

## Stack

- [Astro](https://astro.build) static site, no client framework
- Self-hosted fonts (Cormorant Garamond, Jost) via Fontsource
- Sitemap generated at build time

## Development

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

Pages are built as static files. The endpoints under `/api/` run on Vercel as a serverless
function, so the site is deployed with the Vercel adapter (`@astrojs/vercel`).

## Editing content

All award facts live in one file, `src/data/site.ts`: the fee, deadline, categories,
eligibility rules, the prize and results date, office addresses, bank details, and contact details.
Every page reads from it, so a change there updates the whole site.

## Entries by email

When the mail settings below are set in the Vercel project, the submission form posts each entry
to `/api/entry`, which emails it to the submissions address (the entrant is the Reply-To) and
sends the entrant a copy with the next steps. Nothing is stored on the website. Without the settings, or if sending fails, the form prepares an email for the
entrant to send instead, so an entry is never lost silently.

| Variable | Purpose |
| --- | --- |
| `SMTP_HOST` | Outgoing mail server of the mailbox. |
| `SMTP_PORT` | `465` (default) or `587`. |
| `SMTP_USER` | Mailbox login, normally the full email address. |
| `SMTP_PASS` | Mailbox password. Set it in Vercel only, never in the repository. |
| `ENTRY_MAIL_TO` | Optional. Where entries go (default: the submissions address). |
| `ENTRY_MAIL_FROM` | Optional. Sender address, if the login is not an email address. |

The pages are built with these settings, so redeploy after changing them.

## Sponsored entries

The submission form accepts an optional sponsored entry code. Each code makes one category
free, works once, and one email address or ISBN can hold only one sponsored entry. When every
code has been used the field disappears from the form.

- The codes and keys are Vercel environment variables, never files in this repository; see
  `.env.example` for the names. To issue new codes, change `SPONSORED_CODES` and redeploy.
- Records are kept in a private Vercel Blob store connected to the project.
- The awards office sees which code was used for which entry at `/sponsored-admin/`, using the
  admin key. The page is not linked from the site and is excluded from the sitemap.
- For local development, copy `.env.example` to `.env`, fill in test values and run
  `npm run dev`. Records are then written to `.sponsored-dev/` instead of the Blob store.

## Repository layout

| Path | Purpose |
| --- | --- |
| `brand/` | Original logo files and the brand colour guide |
| `docs/` | Specifications, content plans, and design notes |
| `public/` | Static files served as-is (favicon, social image, robots.txt) |
| `src/data/site.ts` | Site-wide facts and configuration |
| `src/layouts/`, `src/components/` | Shared page shell and components |
| `src/pages/` | One file per page |
| `src/styles/global.css` | Design tokens and styles |
