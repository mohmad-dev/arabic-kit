# Examples — Arabic Developer Ecosystem

Runnable examples for the `@mohmad-dev` packages (the individual packages;
the `@mohmad-dev/arabic-kit` umbrella re-exports the same APIs via subpaths
and is also `[publish-first]`). **Synthetic data only** —
never put a real national ID or phone number in an example, issue, or screenshot.

| Example | What it shows | Run |
|---|---|---|
| [`typescript/`](typescript/) | All five packages from plain TypeScript (ESM) | `npm install && npm test` |
| [`invoice-workflow/`](invoice-workflow/) | Invoice total → format (western/eastern) → tafqeet → slug filename, with a parse round-trip | `npm install && npm test` |
| [`react-hook-form/`](react-hook-form/) | Signup form validation: national ID + Egyptian mobile, masked preview | `npm install && npm test` |
| [`nextjs/`](nextjs/) | Next.js App Router: server page (money/tafqeet/slug) + `POST /api/validate` route | `npm install && npm run build && npm start` |
| [`nestjs/`](nestjs/) | NestJS API: `POST /validate`, `GET /invoice` | `npm install && npm run build && npm start` |

## Publish status (honest)

`@mohmad-dev/egypt-id-js` is on npm. The other four
(`eg-phone-js`, `arabic-money-js`, `arabic-amount-words-js`, `arabic-slug-js`)
are **not published yet** — their `^0.1.0` ranges in these `package.json`
files will only resolve after the owner publishes them `[publish-first]`.

Until then, verify locally exactly the way CI would after publishing, using
local tarballs for the four unpublished packages and npm for egypt-id-js:

```bash
bash scripts/verify-clean.sh            # all examples, clean temp copies
bash scripts/verify-clean.sh nextjs     # just one
```

The script packs the four sibling packages (`../../eg-phone-js`, etc.; set
`ARABIC_KIT_PKG_ROOT` to verify against other checkouts, e.g. fresh GitHub
`main` clones — each is built before packing in that mode),
copies each example to a fresh temp directory, installs with the tarballs
overriding the unpublished ranges, then builds/runs/tests it (including
booting the Next.js and NestJS servers and calling their endpoints).

> أمثلة عملية للباكدجات العربية/المصرية. البيانات كلها تجريبية (synthetic).
> أربع باكدجات لسه ما اتنشرتش على npm؛ سكربت `scripts/verify-clean.sh`
> بيتحقق من كل مثال في مشروع نظيف باستخدام tarballs محلية ليهم
> و`egypt-id-js` من npm.
