# Divy Dedaniya — portfolio

A quiet, single-page portfolio. Charcoal, self-hosted JetBrains Mono, HTML/CSS,
and a minimal TypeScript/Vite entry point. No framework or runtime dependencies.

## Run locally

Requires Node.js 22.12+ (Node.js 22 LTS recommended).

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. For a production preview:

```sh
npm run build
npm run preview
```

## Checks

```sh
npx playwright install chromium
npm test
```

Tests build and serve the production site, then check content, local assets,
keyboard access, section order, narrow-screen overflow, and reduced-motion support.

## Edit

- `index.html`: text, project details, and links. Content works without JavaScript.
- `src/style.css`: layout, colors, and typography.
- `src/main.ts`: entry point importing the stylesheet.
- `public/`: favicon and local font with its license.

The Resume link opens the supplied GitHub PDF preview in a new tab. Review the
PDF's contact details before publishing; the original resume includes a phone number.
Vettor is the current GitHub name for the resume-based interview project; the
resume calls that work ResumeIQ. StudyNotion has no verified public source link.

## Publish on GitHub Pages

1. Create an empty public repository named `portfolio` under `Divy2095`.
2. Push these files to its `main` branch.
3. In **Settings → Pages → Build and deployment**, choose **GitHub Actions**.
4. Run the **Deploy portfolio** workflow (or push another commit).

The included workflow tests, builds, and deploys `dist/`. Relative build asset
paths support `https://divy2095.github.io/portfolio/` without hardcoding the repo name.
Publishing is not performed by local setup or tests.
