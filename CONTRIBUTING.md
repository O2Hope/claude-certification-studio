# Contributing

Start with a [bug, correction, feature or certification issue](https://github.com/O2Hope/claude-certification-studio/issues/new/choose). Search existing issues first. For a new track, follow [the authoring guide](docs/adding-tracks.md).

Fork the project, branch from main and install Node.js 24. Run these checks from the repository root.

```sh
npm ci
npm run format
npm test
npm run build
```

For the browser tests, start `npm run dev` and run `npm run test:e2e` in another terminal. Windows uses Microsoft Edge. On Linux and macOS install Chromium first with `npx playwright install chromium`. Set TEST_URL to exercise another deployed build. Tests use a fresh browser context and simulate an expired exam.

Use `npx prettier --write .` for formatting. Include test evidence and screenshots for interface changes. Check keyboard access, narrow screens and both themes. Keep changes focused and preserve existing backup compatibility.

## Study material

Write your own scenarios and explanations. Cite public technical documentation in the pull request and explain why each correct answer is defensible. Never submit exam dumps, recalled exam items, restricted course content, credentials or learner backups. Keep exercises deterministic and independent of live services.

Reviewers should check correctness, ambiguity, domain assignment, accessibility and backward compatibility before merging. Follow the [code of conduct](CODE_OF_CONDUCT.md).
