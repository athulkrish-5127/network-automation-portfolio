# Content guide

You can maintain the portfolio by editing JSON and Markdown files. You do not need to change Astro components for normal profile, project, skill, or learning updates.

## Update your profile

Edit `src/data/profile.json`. Replace `Your Name`, add your professional email and social profile URLs, and revise the summary or about text. Use a full `https://` URL for LinkedIn. Leave a field blank until you have the real value.

```json
{
  "name": "Your Name",
  "title": "Network Operations Engineer | Aspiring Network Automation Engineer",
  "email": "you@example.com",
  "linkedin": "https://www.linkedin.com/in/your-profile",
  "github": "https://github.com/your-account",
  "resume": "/resume/resume.pdf",
  "resumeAvailable": false
}
```

## Add or edit a project

Create a Markdown file in `src/content/projects/`. The filename becomes its URL slug. The `category` value is automatically used by the project filters. Set `featured: true` to show it on the home page. Status must be `Planned`, `In Progress`, `Completed`, or `Archived`.

```md
---
title: OSPF Configuration Validator
description: Validate selected OSPF configuration expectations in a lab.
category: Network Automation
technologies: [Python, pytest, Cisco IOS]
status: In Progress
featured: true
order: 9
github: https://github.com/your-account/your-repository
demo: ''
image: /diagrams/ospf-validator.svg
---

## Project overview
Describe what you personally built and the current state.

## Problem statement
Explain the network engineering problem.

## Objectives
- State a measurable implementation objective.

## Network topology / architecture
Describe the lab and link a diagram if available.

## Technologies used
List tools actually used, distinguishing planned tools from implemented ones.

## Project structure
Show the repository layout.

## Implementation details
Explain key engineering choices.

## Configuration examples
Use sanitized configuration only.

## Code snippets
Add a short, tested excerpt.

## Testing and validation
Describe what you ran and what the results showed.

## Screenshots and outputs
Add only real, redacted evidence.

## Challenges and solutions
Document a concrete issue and resolution.

## Lessons learned
Summarize practical takeaways.

## Future improvements
List the next useful steps.
```

Every project automatically appears in the listing and its matching category filter. Only projects with `featured: true` appear in the home page feature area. Keep documentation sections even while work is planned; explain when a section is not implemented yet.

## Add screenshots and diagrams

Place project images under `public/images/projects/`, diagrams under `public/diagrams/`, and sanitized screenshots under `public/screenshots/`. Reference a file with its site path, such as `image: /diagrams/ospf-validator.svg`. Give images clear alt text by using a descriptive filename and project context. Redact credentials, hostnames, public IPs, and customer information.

## Add a technical article

Create a Markdown file in `src/content/articles/` with this frontmatter:

```md
---
title: Parsing Cisco CLI Output Safely
description: Notes on parsing command output and validating expected fields.
category: Python
published: 2026-12-09
tags: [Python, Cisco IOS, Parsing]
---

Write the article in Markdown. Use fenced code blocks and add a language after the opening fence, such as `python` or `bash`.
```

Articles sort newest first. The listing estimates reading time from the article body at 220 words per minute. The reading layout renders Markdown and code blocks.

## Update learning progress

Edit `src/content/journey/phase-1.md` through `phase-6.md`. Set `status` to `Planned`, `In Progress`, or `Completed`; list objectives, topics, associated project titles, and optionally add an ISO date (`YYYY-MM-DD`) to `completedAt`. Phases do not become complete automatically.

```yaml
status: In Progress
objectives: [Build reliable command-line habits, Write small Python programs]
topics: [Linux, Python, Git, GitHub]
projects: [Linux Network Information Collector]
completedAt: ''
```

## Replace your résumé

Copy your PDF to `public/resume/resume.pdf`. Then set `resumeAvailable` to `true` in `src/data/profile.json`. The résumé link will activate. Do not add a résumé containing information you do not want publicly accessible.

## Add or update a skill

Edit the matching category in `src/data/skills.json`. Each entry is a name and proficiency label. Allowed labels are `Experienced`, `Working Knowledge`, `Learning`, and `Planned`. Keep the label accurate and do not infer expertise from course enrollment.

## Publish website changes

1. Preview locally with `pnpm dev`.
2. Check your edit and run `pnpm build`.
3. Commit and push to the `main` branch on GitHub.
4. Review the GitHub Actions build check.
5. If connected, Vercel deploys the new static site and provides a preview URL.

Keep `.env`, credentials, and unredacted device or customer data out of Git.
