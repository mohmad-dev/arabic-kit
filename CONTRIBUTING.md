# Contributing to arabic-kit

Thanks for your interest! `@mohmad-dev/arabic-kit` is an umbrella package:
pure re-exports of the five standalone Arabic/Egyptian utility packages
(`egypt-id-js`, `eg-phone-js`, `arabic-money-js`,
`arabic-amount-words-js`, `arabic-slug-js`). It holds **zero logic of its
own** — fixes and features belong in the standalone package that owns them,
then the dependency range here is bumped.

## Getting started

```bash
git clone https://github.com/mohmad-dev/arabic-kit.git
cd arabic-kit
npm install
npm test
```

`npm test` builds the ESM and CommonJS outputs and runs the
[`node:test`](https://nodejs.org/api/test.html) suites in `test/`, which
assert that every subpath is a pure re-export (same function references as
the standalone packages). `npm run typecheck` type-checks the source and
the type-level tests in `test-d/` without emitting files.

## Guidelines

- **No logic here.** `src/` files are one-line re-exports. If you need a
  behavior change, open the issue/PR in the standalone package instead.
- **Dependencies, not peerDependencies.** One install must bring all five
  packages; that is the point of the umbrella.
- **Add a test for every change**, including identity checks for any new
  subpath (the exported function must be the standalone package's own).
- **Match the existing style**: strict TypeScript, JSDoc on entry points.

## Reporting issues

If a function misbehaves, please report it in the standalone package's
repo with the exact input and output. Open an issue here only for
packaging problems: missing subpaths, broken types, or dependency ranges.

## Pull requests

1. Fork the repo and create a branch from `main`.
2. Make your change with tests.
3. Run `npm test` and `npm run typecheck` and make sure both pass.
4. Open the pull request describing what changed and why.

By contributing, you agree that your contributions will be licensed under
the [MIT License](LICENSE).
