# Network Automation Portfolio

A static Astro portfolio for a Network Operations Engineer building toward Network Automation Engineering. The site clearly separates established networking experience, skills in progress, planned study, and completed project evidence.

## Requirements

- Node.js 22.12 or newer
- pnpm 11.25.0 (managed with Corepack)

## Local development

```sh
corepack enable
pnpm install
pnpm dev
```

Open the local URL printed by Astro. Run `pnpm build` for the production build and `pnpm preview` to inspect it locally.

## Content updates

Start with [`CONTENT_GUIDE.md`](CONTENT_GUIDE.md). Profile and social links are centralized in `src/data/profile.json`; skills are in `src/data/skills.json`; projects, articles, and learning phases use Astro Markdown content collections under `src/content/`.

## Deployment

Recommended: deploy the static `dist/` output to Vercel. Import the GitHub repository, select the Astro preset, use `pnpm build` as the build command and `dist` as the output directory. This avoids maintaining a separate deployment workflow and supports preview deployments for pull requests. A GitHub Actions build check is included. Update `site` in `astro.config.mjs` to your final canonical domain before launch.

GitHub Pages is also suitable for a static site; set the correct `site` and `base` in Astro config if deploying under a repository subpath, then add a Pages deployment workflow.

## GitHub

The project is prepared for `https://github.com/athulkrish-5127/network-automation-portfolio`. After reviewing and adding personal details, commit and push the branch to GitHub.

## Privacy and accuracy

Do not commit credentials, `.env` files, private device data, or unredacted configuration. Planned projects contain no invented results, screenshots, repositories, or live demos. Add a real résumé at `public/resume/resume.pdf` before enabling its download link.
