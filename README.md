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

```bash
npm run preview
```

The build output is the static `dist/` folder, deployable to any static host.

## Editing content

All award facts live in one file, `src/data/site.ts`: the fee, deadline, categories,
eligibility rules, the prize and results date, office addresses, bank details, and contact details.
Every page reads from it, so a change there updates the whole site.

To have the submission form post entries to a backend instead of preparing an email,
set `formEndpoint` in that file to a URL that accepts a JSON POST.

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
