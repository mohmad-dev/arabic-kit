# Publishing checklist (arabic-kit umbrella)

Status: **local only, not published, no GitHub repo yet.** Name
`@mohmad-dev/arabic-kit` was **approved by Mohamed** (2026-12-29) and was
free on npm (HTTP 404) when checked that day. Mohamed must create the empty
public GitHub repo `arabic-kit` (the GitHub App cannot create repos, 403)
before the initial push; publishing itself needs his approval + 2FA session.

Open decisions before publish: (a) egypt-id-js dependency range `^1.29.0`
vs `^1.30.0` after the error-catalog release, (b) whether to add a
`./egypt-id-zod` subpath re-exporting `egypt-id-js/zod` or document direct
import from the standalone package.

## Before publishing

1. Publish the four unpublished standalone packages first
   (`eg-phone-js`, `arabic-money-js`, `arabic-amount-words-js`,
   `arabic-slug-js`, all `0.1.0`). `egypt-id-js` is already on npm (`1.29.0`).
   The umbrella must be published **last** — its dependencies have to exist
   on the registry.
2. Swap the local `file:` dependencies in `package.json` for semver ranges:

   | Dependency | Local (now) | At publish |
   | --- | --- | --- |
   | `@mohmad-dev/egypt-id-js` | `file:../egypt-id-js-release` | `^1.29.0` |
   | `@mohmad-dev/eg-phone-js` | `file:../eg-phone-js` | `^0.1.0` |
   | `@mohmad-dev/arabic-money-js` | `file:../arabic-money-js` | `^0.1.0` |
   | `@mohmad-dev/arabic-amount-words-js` | `file:../arabic-amount-words-js` | `^0.1.0` |
   | `@mohmad-dev/arabic-slug-js` | `file:../arabic-slug-js` | `^0.1.0` |

   Note: the local egypt-id checkout is `egypt-id-js-release` at version
   `1.28.0`; the published line is `1.29.0`, hence `^1.29.0`.
3. `npm install` (refresh lockfile against the registry), then
   `npm run typecheck && npm test && npm pack --dry-run`.
4. `npm publish --access public` — `prepublishOnly` runs
   `scripts/check-publish.mjs`, which **refuses to publish while any
   `file:` dependency remains**, plus typecheck and tests.

## Versioning rule

Any standalone-package update = bump its range here + patch/minor bump of
the umbrella. The umbrella itself holds no logic.
