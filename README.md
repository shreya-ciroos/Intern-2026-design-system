# Intern-2026-design-system

A standalone copy of the `@trinetra/design-system` and `@trinetra/design-tokens` packages,
snapshotted from [trinetra](https://github.com/ciroos-ai/trinetra) (`observer/packages/design-system`
and `observer/packages/design-tokens`) for intern use. This repo is independent of trinetra —
commits here do not affect the original.

## Structure

- `packages/design-system` — React component library (`@trinetra/design-system`)
- `packages/design-tokens` — Design tokens generated via Style Dictionary (`@trinetra/design-tokens`)

`design-system` depends on `design-tokens`'s generated CSS output, so both packages are kept
in this repo together.

## Getting started

```bash
yarn install
yarn build
yarn storybook
```
