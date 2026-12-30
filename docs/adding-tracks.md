# Add a certification track

The registry in [tracks/index.js](../tracks/index.js) controls availability. A placeholder only needs a stable slug and title. The app exposes available tracks through the track query parameter and falls back to Developer Foundations for unknown or unavailable IDs.

1. Open a certification proposal with the official public blueprint, a scope outline and a review plan. Keep the placeholder unavailable until content is ready.
2. Create a directory under tracks using the slug. Follow [the Developer Foundations manifest](../tracks/developer-foundations/index.js). Supply the title, id, official course URL, availability flag, domains, percentage weights, lessons, question bank, labs, hints, modules, daily goals and exam settings.
3. Keep domain order aligned across all arrays. Weights sum to 100. Each domain needs a lesson with a title, explanation, example and reflection prompt. Labs use a title, task, parameter name, TypeScript type, reference expression and input/output test pairs. Include a separate hint.
4. Use a contiguous numeric question ID, prompt q, zero-based domain d, distinct options, correct answers and explanation why. Append new IDs. Do not reorder existing IDs or change the meaning of a stored result. Plan a data migration for incompatible changes.
5. Set exam.minutes and exam.allocation, the question count per domain. Each domain needs enough unique items for a complete exam. The plan starts with a diagnostic, switches to targeted review after reviewAfter, then schedules the exam on examDay. Modules use title, course path suffix and inclusive start/end days.
6. Import the manifest into the registry and replace the matching placeholder. Set available to true only when all checks pass. Update the README status table, browser coverage and public references.

The shared engine currently assumes a diagnostic per domain, daily practice, one coding lab per domain and a timed exam. Adapt the shared UI and tests before publishing a track that needs a different learning format.

## Verify before merging

Run the checks in [CONTRIBUTING.md](../CONTRIBUTING.md). Exercise the direct track URL, finish a diagnostic, run a lab, reload during an exam and import a backup. Switch tracks and check that progress and drafts stay separate. A backup from a different track should be rejected. Legacy backups without a track belong to Developer Foundations.
