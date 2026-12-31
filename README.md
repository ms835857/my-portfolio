# Muhammad Saad · Dev_Handyman

[Explore my portfolio](https://devhandyman.pages.dev/) for small business websites, mobile apps and workflow automation.

[Review a Facebook draft](https://devhandyman.pages.dev/ai-draft-review#review) with a local naive Bayes model and [reproduce a classification error](https://devhandyman.pages.dev/testing-draft-classifier).

[Try the lead routing demo](https://devhandyman.pages.dev/website-lead-automation#demo) to test duplicate submissions, routing and a CRM outage with fictional enquiries.

## Practical project checklists

- [Contact form repair](https://devhandyman.pages.dev/web-development#project-checklist) follows a test message from a phone to the inbox.
- [Website form to CRM](https://devhandyman.pages.dev/workflow-automation#lead-checklist) covers duplicate submissions, repeat customers and retries.
- [Mobile app prototype testing](https://devhandyman.pages.dev/mobile-app-development#project-checklist) helps decide when a working build is needed.
- [Facebook Page Bot](https://devhandyman.pages.dev/facebook-bot) is a personal project in development. Try a simulated draft approval without connecting Facebook.

## Development

Run `npm ci`, then `npm run build` and `npm run preview`. Open the displayed URL under `/my-portfolio/`. The production build generates the static service pages and both sitemaps after Vite builds the React homepage. Use `npm run dev` for homepage development.

Edit the service copy in `scripts/service-pages.mjs`, the checklists in `scripts/client-guides.mjs` and the shared layout in `scripts/service-layout.mjs`. Check the demo and motion controls on mobile and desktop before publishing.

## Project guide

[Project brief](PRD.md) · [Run locally](docs/RUNBOOK.md) · [Architecture](docs/ARCHITECTURE.md) · [Review status](PROJECT_STATUS.md)

[Desktop preview](docs/media/desktop.png) · [Phone preview](docs/media/phone.png)

![Choose a service → Run a simulation → Discuss a project](docs/media/workflow.png)
