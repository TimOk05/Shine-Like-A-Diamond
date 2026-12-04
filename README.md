# Shine Like A Diamond — website concept

An independent, British English website concept for the cleaning team at [@shinelikeadiamond0025](https://www.instagram.com/shinelikeadiamond0025/), serving Lincolnshire and Nottinghamshire.

Public preview: https://TimOk05.github.io/Shine-Like-A-Diamond/

The demo is labelled throughout and carries `noindex, nofollow`. Images are AI-created illustrations, not the company's actual cleaning work. No bookings, enquiries or analytics are sent by the site.

## Development

Requires Node.js 20.9+ (Node.js 22 recommended).

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:4187/Shine-Like-A-Diamond/ . The development server deliberately uses the GitHub Pages base path and a dedicated port. Only `public/` is served.

```sh
npm run check
npm run build
npm test
```

Tests use installed Google Chrome through Playwright. Install Chrome, or change the Playwright configuration to bundled Chromium and run `npx playwright install chromium` if required. Test output and screenshots go to the operating system temporary directory under `shine-like-a-diamond-qa`, outside source and deployment.

## Publication

GitHub Pages is configured for GitHub Actions. Changes to `public/` on `main` deploy automatically through `.github/workflows/pages.yml`. The workflow publishes only `public/`, excluding tests, source documentation and dependencies. `npm run build` additionally produces a local `dist/` copy.

## Interaction

- Responsive menu with Escape and keyboard support.
- Before/after range control with keyboard support and an explicit illustration label.
- Native accessible FAQ disclosures.
- Enquiry builder validates required name and location, previews a message, and copies it only when requested. Instagram opens separately for the visitor to send the message themselves.
- No backend, account, cookies, local storage, tracking or client-side libraries.

`@playwright/test` and `sharp` are development dependencies. Sharp was used to optimise the generated images. Manrope and Newsreader are self-hosted; SIL Open Font License texts are included beside their files.

See `DEMO-HANDOFF.md` for evidence, acceptance checks and remaining limitations, and `ASSETS.md` for asset provenance.
