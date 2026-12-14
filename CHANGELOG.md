# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

## [2.0.0](https://github.com/doeixd/create-virtualized-list-solid/compare/v1.4.0...v2.0.0) (2026-12-14)

### ⚠ BREAKING CHANGES

* Upgraded to **SolidJS 2.0** (`solid-js` `^2.0.0` and `@solidjs/web` `^2.0.0` peer dependencies).
* Replaced `@tanstack/solid-virtual` peer dependency with a built-in Solid 2.0 adapter over `@tanstack/virtual-core` (`createVirtualizer` and `createWindowVirtualizer` are now also exported directly).
* Updated minimum Node.js engine requirement to `>=22`.

### Features

* Added native Solid 2.0 virtualizer adapter (`src/virtualizer.ts`) using `createStore`, `reconcile`, `onSettled`, and split `createEffect`.
* Migrated `createVirtualizedList`, `VirtualizedList`, and `mergeRefs` to Solid 2.0 APIs (`@solidjs/web`, `merge`, `omit`, Solid 2.0 `JSX.Ref` arrays).

### Chores

* Updated dev tooling to `@solidjs/vite-plugin`, `@solidjs/babel-plugin`, `vite@8`, `vitest@5`, `jsdom@31`, `typescript@5.9`, and `pridepack@2.6.4`.
* Fixed `package.json` `exports` condition ordering (`"types"` first) and updated CI workflow to Node 22.

## [1.3.0](https://github.com/doeixd/create-virtualized-list-solid/compare/v1.2.2...v1.3.0) (2024-09-05)


### Features

* :sparkles: Added root ref to return value, and changed how width/height are used ([d6a2d33](https://github.com/doeixd/create-virtualized-list-solid/commit/d6a2d336ac70d2a0b783d160f477961e43e897d2))

### [1.2.2](https://github.com/doeixd/create-virtualized-list-solid/compare/v1.2.1...v1.2.2) (2024-09-04)


### Bug Fixes

* :art: made result of itemCreator easire to reason about the reactivity ([c51853f](https://github.com/doeixd/create-virtualized-list-solid/commit/c51853ff9d14669d48036a3ce91919ed33c42e87))

### [1.2.1](https://github.com/doeixd/create-virtualized-list-solid/compare/v1.2.0...v1.2.1) (2024-09-04)


### Bug Fixes

* :bug: Fixed misc issues and formatting ([3853c6d](https://github.com/doeixd/create-virtualized-list-solid/commit/3853c6de08aa958cf30b98159eb5672101a6eb4c))

## [1.2.0](https://github.com/doeixd/create-virtualized-list-solid/compare/v1.1.0...v1.2.0) (2024-09-04)


### Features

* :sparkles: Added configurable reactivity/change tracking to list item creation functions ([839ca1b](https://github.com/doeixd/create-virtualized-list-solid/commit/839ca1b0c10ed64644b622a7127e3b2c791e38f3))

## [1.1.0](https://github.com/doeixd/create-virtualized-list-solid/compare/v1.0.14...v1.1.0) (2024-09-04)


### Features

* :sparkles: Added a simple VirtualizedList component ([329f6e3](https://github.com/doeixd/create-virtualized-list-solid/commit/329f6e3efff4c7996a1bc3a743d8528a101dc066))


### Bug Fixes

* :poop: Improved reactivity of the virtualizer and options ([83e6e6e](https://github.com/doeixd/create-virtualized-list-solid/commit/83e6e6ef0eff32b3f875790d67cccf5a6617e1d9))
* changed the release script ([26bdb94](https://github.com/doeixd/create-virtualized-list-solid/commit/26bdb9498c7f6c172dcdcafad50e851ed3350df7))

### [1.0.6](https://github.com/doeixd/create-virtualized-list-solid/compare/v1.0.5...v1.0.6) (2024-09-03)

### [1.0.5](https://github.com/doeixd/create-virtualized-list-solid/compare/v1.0.4...v1.0.5) (2024-09-03)

### [1.0.4](https://github.com/doeixd/create-virtualized-list-solid/compare/v1.0.3...v1.0.4) (2024-09-03)

### [1.0.3](https://github.com/doeixd/create-virtualized-list-solid/compare/v1.0.2...v1.0.3) (2024-09-03)
