# Muhammad Saad · Dev_Handyman

[Explore my portfolio](https://ms835857.github.io/my-portfolio/) for small business websites, mobile apps and workflow automation.

[Review a Facebook draft](https://ms835857.github.io/my-portfolio/ai-draft-review.html#review) with a local naive Bayes model and [reproduce a classification error](https://ms835857.github.io/my-portfolio/testing-draft-classifier.html).

[Try the lead routing demo](https://ms835857.github.io/my-portfolio/website-lead-automation.html#demo) to test duplicate submissions, routing and a CRM outage with fictional enquiries.

## Practical project checklists

- [Contact form repair](https://ms835857.github.io/my-portfolio/web-development.html#project-checklist) follows a test message from a phone to the inbox.
- [Website form to CRM](https://ms835857.github.io/my-portfolio/workflow-automation.html#lead-checklist) covers duplicate submissions, repeat customers and retries.
- [Mobile app prototype testing](https://ms835857.github.io/my-portfolio/mobile-app-development.html#project-checklist) helps decide when a working build is needed.
- [Facebook Page Bot](https://ms835857.github.io/my-portfolio/facebook-bot.html) is a personal project in development. Try a simulated draft approval without connecting Facebook.

## Development

Run `npm ci`, then `npm run build` and `npm run preview`. Open the displayed URL under `/my-portfolio/`. The production build generates the static service pages and both sitemaps after Vite builds the React homepage. Use `npm run dev` for homepage development.

Edit the service copy in `scripts/service-pages.mjs`, the checklists in `scripts/client-guides.mjs` and the shared layout in `scripts/service-layout.mjs`. Check the demo and motion controls on mobile and desktop before publishing.

## Project guide

[Project brief](PRD.md) · [Run locally](docs/RUNBOOK.md) · [Architecture](docs/ARCHITECTURE.md) · [Review status](PROJECT_STATUS.md)

[Desktop preview](docs/media/desktop.png) · [Phone preview](docs/media/phone.png)

![Choose a service → Run a simulation → Discuss a project](docs/media/workflow.png)
