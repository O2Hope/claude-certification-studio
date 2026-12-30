# Claude Certification Studio

[![Test and deploy](https://github.com/O2Hope/claude-certification-studio/actions/workflows/site.yml/badge.svg)](https://github.com/O2Hope/claude-certification-studio/actions/workflows/site.yml)
[![Study online](https://img.shields.io/badge/Study_online-GitHub_Pages-b95130)](https://o2hope.github.io/claude-certification-studio/)

**[Start the eight-question diagnostic](https://o2hope.github.io/claude-certification-studio/)** and build a 30-day plan around the topics you need most. No login, model key or paid service is required for the practice app.

![Study dashboard showing today's exercises and domain accuracy](docs/dashboard.png)

## Certification tracks

Select the certification name at the top of the dashboard to browse tracks.

| Claude certification | Availability |
| --- | --- |
| [Developer Foundations](https://o2hope.github.io/claude-certification-studio/?track=developer-foundations) | Available |
| Associate Foundations | Coming soon |
| Developer Professional | Coming soon |
| Architect Foundations | Coming soon |
| Architect Professional | Coming soon |

## Study with the app

1. Take the diagnostic. The app combines your accuracy and domain weights to recommend a topic.
2. Work through the daily lesson, flashcards, quiz and coding exercise. The study plan links to the [official course](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations), which may require a separate sign-in.
3. Try a 53-question mock exam when you have two hours. The timer keeps running if you leave. Review explanations and missed concepts afterwards.

The 79 original study questions are shared across activities, so repeat attempts overlap. Accuracy is a practice measure. It cannot predict a scaled exam score. Labs run JavaScript or transpiled TypeScript against simulated data. Only run code you understand.

**Keep a backup.** Progress is stored in this browser. Use Settings → Export backup before changing browsers or clearing site data. Import it on the same track to restore progress. Editor drafts stay on the original device. Local development and GitHub Pages use separate storage.

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open [localhost:5176](http://localhost:5176). For a production build, run `npm run build` followed by `npm run preview`.

## Help improve the studio

- [Report a bug or suggest study material](https://github.com/O2Hope/claude-certification-studio/issues/new/choose)
- [Contribution guide](CONTRIBUTING.md) and [track authoring guide](docs/adding-tracks.md)
- [Security reporting](SECURITY.md) and [community guidelines](CODE_OF_CONDUCT.md)

## Deployment

The [Pages workflow](.github/workflows/site.yml) checks formatting and content, builds for the repository subpath and runs Chromium against the production bundle. Pull requests only run checks. Successful builds of main publish the dist directory through GitHub Pages. For a fork, select GitHub Actions in Settings → Pages and run the workflow on main.

This is an independent study project. Anthropic does not sponsor or endorse it. For registration and eligibility, consult the [official certification program](https://anthropic-partners.skilljar.com/page/partner-certifications).

## License

This project is licensed under the [MIT License](LICENSE).
