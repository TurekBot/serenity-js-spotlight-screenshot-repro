# Serenity/JS Playwright Test Template

> **This fork is a minimal bug reproduction**, not a project to build on. It's the official
> [`serenity-js-playwright-test-template`](https://github.com/serenity-js/serenity-js-playwright-test-template)
> with one line changed in `playwright.config.ts` (switching `Photographer`'s strategy to
> `TakePhotosOfInteractions`) and one new file added, `spec/spotlight-screenshot-bug.spec.ts`.
> See [the bug](https://github.com/serenity-js/serenity-js/issues/3641) for more details.
>
> ```shell
> npm ci
> npx playwright install chromium
> npm test -- --project=chromium spec/spotlight-screenshot-bug.spec.ts
> npm run test:report  # to see the report
> ```
>
> Then either using the report or directly, under `reports/serenity-js/test-runs/.../`, compare the screenshots:
> - `screenshot-*-alice-enters--buy-groceries--into--*.png`
> - `screenshot-*-bob-presses-key-enter-in--what-need-*.png`
>
> They both show Bob's "Walk the dog" page.
