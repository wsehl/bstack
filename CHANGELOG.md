# Changelog

## [1.9.1](https://github.com/wsehl/bstack/compare/v1.9.0...v1.9.1) (2026-12-08)


### Miscellaneous Chores

* adopt @cloudflare/oxlint-config ([#49](https://github.com/wsehl/bstack/issues/49)) ([55ad1d6](https://github.com/wsehl/bstack/commit/55ad1d6dc375e5e9583e96f24432ec0f5e0d2300))

## [1.9.0](https://github.com/wsehl/bstack/compare/v1.8.0...v1.9.0) (2026-12-04)


### Features

* add bstack agent skill ([#46](https://github.com/wsehl/bstack/issues/46)) ([7142d98](https://github.com/wsehl/bstack/commit/7142d985b5bf45edeca7b6b77c877cd97233298b))
* **sync:** keep hand-written PR descriptions across syncs ([#48](https://github.com/wsehl/bstack/issues/48)) ([a6b03be](https://github.com/wsehl/bstack/commit/a6b03bea0e22c1287b5eabb67594ea2962b89a45))


### Documentation

* clean up readme ([96480a8](https://github.com/wsehl/bstack/commit/96480a81d9c68a53db1c8c9492c6b1ea8b9ef052))

## [1.8.0](https://github.com/wsehl/bstack/compare/v1.7.0...v1.8.0) (2026-09-29)


### Features

* **install:** add standalone binary install and detect the real upgrade owner ([#44](https://github.com/wsehl/bstack/issues/44)) ([16d70f9](https://github.com/wsehl/bstack/commit/16d70f9c4c2ee8f149116e664e96b0ca179a0867))

## [1.7.0](https://github.com/wsehl/bstack/compare/v1.6.1...v1.7.0) (2026-09-29)


### Features

* **sync:** show planned pull request changes in dry run ([#40](https://github.com/wsehl/bstack/issues/40)) ([a96571e](https://github.com/wsehl/bstack/commit/a96571e1092704a6bbe32a2b4e5536de5e9b9bb9))


### Bug Fixes

* **commit:** append bstack-id to an existing trailer block ([#35](https://github.com/wsehl/bstack/issues/35)) ([7f19889](https://github.com/wsehl/bstack/commit/7f198896eba734d3b0d6a354f68422bcc8409443))
* **commit:** reject SHA-256 signatures and non-UTF-8 messages ([#36](https://github.com/wsehl/bstack/issues/36)) ([e2994e0](https://github.com/wsehl/bstack/commit/e2994e04e1267bf06747b9465762f540c8fe3f70))
* **commit:** use a placeholder title for empty commit messages ([#34](https://github.com/wsehl/bstack/issues/34)) ([ef80343](https://github.com/wsehl/bstack/commit/ef8034364cec9aad1eafd21527828901de56d1e9))
* **process:** abbreviate long arguments in command errors ([#37](https://github.com/wsehl/bstack/issues/37)) ([cd84704](https://github.com/wsehl/bstack/commit/cd8470477192fb9261ef4e3c12569a1dfe6a7bc8))
* **state:** share stack state across linked worktrees ([#38](https://github.com/wsehl/bstack/issues/38)) ([7df2b60](https://github.com/wsehl/bstack/commit/7df2b60803ccc9ddc9454d4d1eb968107c7d95b2))
* **sync:** don't close another branch's pull requests by accident ([#42](https://github.com/wsehl/bstack/issues/42)) ([83266e3](https://github.com/wsehl/bstack/commit/83266e36ff380f7cb83f9277c7e7ec813c31835c))
* **sync:** stop when a merged pull request is still in the stack ([#41](https://github.com/wsehl/bstack/issues/41)) ([4187502](https://github.com/wsehl/bstack/commit/418750233d4256aaa35848136a0e7a566147be68))
* **upgrade:** refuse to guess when no global install is found ([#39](https://github.com/wsehl/bstack/issues/39)) ([867d88f](https://github.com/wsehl/bstack/commit/867d88f8da4f8a69ce75c832e0e4a073d90ebafd))


### Styles

* update formatting ([795f717](https://github.com/wsehl/bstack/commit/795f71746e7667f8cbb2c9a4c3567e92caedc437))

## [1.6.1](https://github.com/wsehl/bstack/compare/v1.6.0...v1.6.1) (2026-09-08)


### Miscellaneous Chores

* format a bit better ([e2b1232](https://github.com/wsehl/bstack/commit/e2b12327e7049fa471c660bc237a25cd029ad9f4))

## [1.6.0](https://github.com/wsehl/bstack/compare/v1.5.3...v1.6.0) (2026-09-08)


### Features

* add update command ([9f817a7](https://github.com/wsehl/bstack/commit/9f817a7a116c14126200036db701d90bbc9b43fc))


### Documentation

* update readme ([93ea4ae](https://github.com/wsehl/bstack/commit/93ea4aea9cce4d3fd3971ff9eb4dfdea367d41a3))


### Miscellaneous Chores

* update tooling ([568d7a9](https://github.com/wsehl/bstack/commit/568d7a934e1de758ff7a920bf57f6220fae50498))

## [1.5.3](https://github.com/wsehl/bstack/compare/v1.5.2...v1.5.3) (2026-09-08)


### Code Refactoring

* **cli:** separate parsing and command-specific help ([6bb0aa5](https://github.com/wsehl/bstack/commit/6bb0aa565d2749d403143719f986752182fabcbe))
* **sync:** encode reconciliation invariants ([982896a](https://github.com/wsehl/bstack/commit/982896a40a59c2ea00bce6b9e39b274ce2a10f4e))

## [1.5.2](https://github.com/wsehl/bstack/compare/v1.5.1...v1.5.2) (2026-08-30)


### Miscellaneous Chores

* update oxc configs ([4b10ced](https://github.com/wsehl/bstack/commit/4b10ced8a0df5f1dc39eef898f3ae38dbc9745e9))


### Code Refactoring

* **cli:** organize commands and format everything ([944e427](https://github.com/wsehl/bstack/commit/944e42749cab0c38cc3c9cad85574023dd0c3be9))

## [1.5.1](https://github.com/wsehl/bstack/compare/v1.5.0...v1.5.1) (2026-08-25)


### Bug Fixes

* **sync:** rebuild stacks after base and survivor order changes ([6c20767](https://github.com/wsehl/bstack/commit/6c207673d679aae353f190aa4d0af97e6864cffc))

## [1.5.0](https://github.com/wsehl/bstack/compare/v1.4.0...v1.5.0) (2026-08-24)


### Features

* **sync:** reject duplicate IDs and skip unchanged pushes ([f79c7c2](https://github.com/wsehl/bstack/commit/f79c7c2b680a5c724b9a3106d9a8a3d8ef4a59dc))


### Bug Fixes

* **sync:** skip relinking unchanged stack members after merge ([c9ab681](https://github.com/wsehl/bstack/commit/c9ab681cca2f015ce4f0bb12156e79e3e213fb37))


### Tests

* **checkout:** add git integration coverage ([80c71b2](https://github.com/wsehl/bstack/commit/80c71b299ad17b917bb65bb7c5cf9970228487c6))

## [1.4.0](https://github.com/wsehl/bstack/compare/v1.3.0...v1.4.0) (2026-08-24)


### Features

* **sync:** report PR outcomes by number ([4ff4529](https://github.com/wsehl/bstack/commit/4ff452991e7836dd8dbad6f0afc23893144b3ec2))

## [1.3.0](https://github.com/wsehl/bstack/compare/v1.2.1...v1.3.0) (2026-08-24)


### Features

* **sync:** report per-PR sync outcomes ([0173bd0](https://github.com/wsehl/bstack/commit/0173bd01de303abb8b45b6db30d79d90a824b272))

## [1.2.1](https://github.com/wsehl/bstack/compare/v1.2.0...v1.2.1) (2026-08-24)


### Bug Fixes

* **sync:** close pull requests for omitted commits ([a0bcf07](https://github.com/wsehl/bstack/commit/a0bcf0736e82222033df45e304fe913635a20b63))

## [1.2.0](https://github.com/wsehl/bstack/compare/v1.1.6...v1.2.0) (2026-08-24)


### Features

* **sync:** create and reorder pull requests by stable identity ([f2afa3e](https://github.com/wsehl/bstack/commit/f2afa3e0b6c29eb8e1d3925e68c44d5d6f119ee6))


### Code Refactoring

* **git:** expose repository state as queries ([cd9fbc0](https://github.com/wsehl/bstack/commit/cd9fbc03de8e4fd7701507026f65c526a7286be3))

## [1.1.6](https://github.com/wsehl/bstack/compare/v1.1.5...v1.1.6) (2026-08-23)


### Bug Fixes

* **sync:** allow syncing with a dirty working tree ([25b52eb](https://github.com/wsehl/bstack/commit/25b52ebe91d360eda3e1cf78cf6d8c2e76877836))

## [1.1.5](https://github.com/wsehl/bstack/compare/v1.1.4...v1.1.5) (2026-08-22)


### Documentation

* add npmx badge ([88c935b](https://github.com/wsehl/bstack/commit/88c935b5b6d674fad46dd84ffeca5e5bb00fab09))

## [1.1.4](https://github.com/wsehl/bstack/compare/v1.1.3...v1.1.4) (2026-08-22)


### Bug Fixes

* publish CLI as .mjs ([6bbc98f](https://github.com/wsehl/bstack/commit/6bbc98fa1f5a2eb37fa6da2e8371094814af61a9))


### Documentation

* add stacking.dev reference ([4f49fa0](https://github.com/wsehl/bstack/commit/4f49fa0155264eb83b31e2dda4b262e9ccbf87b4))

## [1.1.3](https://github.com/wsehl/bstack/compare/v1.1.2...v1.1.3) (2026-08-22)


### Miscellaneous Chores

* clean up defaults ([df8e269](https://github.com/wsehl/bstack/commit/df8e269cadffcbc6bde4d0de1b3381b7dea8a873))

## [1.1.2](https://github.com/wsehl/bstack/compare/v1.1.1...v1.1.2) (2026-08-22)


### Tests

* cover sync rollback and checkout safety ([6f467e0](https://github.com/wsehl/bstack/commit/6f467e072330ea56540c4cb2e807d45245975455))

## [1.1.1](https://github.com/wsehl/bstack/compare/v1.1.0...v1.1.1) (2026-08-22)


### Miscellaneous Chores

* add license ([3b14b5e](https://github.com/wsehl/bstack/commit/3b14b5e24b23163b90fdb9008abbf9c85cda3645))

## [1.1.0](https://github.com/wsehl/bstack/compare/v1.0.4...v1.1.0) (2026-08-22)


### Features

* add verbose logging ([#14](https://github.com/wsehl/bstack/issues/14)) ([0c67e7f](https://github.com/wsehl/bstack/commit/0c67e7f57446ad2634426c5416b00cf00b6633de))


### Documentation

* update readme ([4a9d1ca](https://github.com/wsehl/bstack/commit/4a9d1ca91800b851054498d0d0956f3b1f5d0f38))


### Styles

* format pkg json ([#12](https://github.com/wsehl/bstack/issues/12)) ([421e1ac](https://github.com/wsehl/bstack/commit/421e1accfcad4572d00d3ab8392b53b62ea8cee8))


### Code Refactoring

* replace zod with valibot ([1d4726e](https://github.com/wsehl/bstack/commit/1d4726ec491ec87237bafb2945649207703904c1))
* separate stack domain from git operations ([#13](https://github.com/wsehl/bstack/issues/13)) ([60fb9ea](https://github.com/wsehl/bstack/commit/60fb9ea958bdfcf63a4df72c594cb75a9d4ac46a))

## [1.0.4](https://github.com/wsehl/bstack/compare/v1.0.3...v1.0.4) (2026-08-21)


### Miscellaneous Chores

* rename script name ([8be94bb](https://github.com/wsehl/bstack/commit/8be94bb351878d8f72d64faa207ca7bb0deddb18))

## [1.0.3](https://github.com/wsehl/bstack/compare/v1.0.2...v1.0.3) (2026-08-21)


### Continuous Integration

* add ci workflow and fix release workflow ([b8040f7](https://github.com/wsehl/bstack/commit/b8040f744bb1f1e7eb6140212301ffaefca860ad))

## [1.0.2](https://github.com/wsehl/bstack/compare/v1.0.1...v1.0.2) (2026-08-21)


### Continuous Integration

* update release workflow ([e44e43a](https://github.com/wsehl/bstack/commit/e44e43ab34bc33a2f499b9b9eb3e9b0a1f7716da))

## [1.0.1](https://github.com/wsehl/bstack/compare/v1.0.0...v1.0.1) (2026-08-21)


### Miscellaneous Chores

* **release-please:** support more changelog section types ([719c80b](https://github.com/wsehl/bstack/commit/719c80b4e403d707637e389af08948037a32bd12))


### Code Refactoring

* change naming ([174df55](https://github.com/wsehl/bstack/commit/174df552e6ba0ccc4cd5bf1cada738fd773fe0fa))
* clarify stack naming and terminology ([6e3a2e3](https://github.com/wsehl/bstack/commit/6e3a2e3da45891a893b5cde38aec2134c1b2d1db))

## [1.0.0](https://github.com/wsehl/bstack/compare/v0.3.0...v1.0.0) (2026-08-21)


### ⚠ BREAKING CHANGES

* support stack removal and namespace change identities

### Features

* support stack removal and namespace change identities ([ecba17f](https://github.com/wsehl/bstack/commit/ecba17f919a44ae821bcef7efdd198f45057a31a))

## [0.3.0](https://github.com/wsehl/bstack/compare/v0.2.2...v0.3.0) (2026-08-21)


### Features

* **cli:** create ready pull requests by default ([1465962](https://github.com/wsehl/bstack/commit/14659626e0639f35fdb7b47fed2c150770b3d59c))

## [0.2.2](https://github.com/wsehl/bstack/compare/v0.2.1...v0.2.2) (2026-08-21)


### Bug Fixes

* **sync:** rebuild stacks when inserting pull requests ([717a6fc](https://github.com/wsehl/bstack/commit/717a6fcfbb45090037737bc1b9038a4b0968d164))

## [0.2.1](https://github.com/wsehl/bstack/compare/v0.2.0...v0.2.1) (2026-08-21)


### Bug Fixes

* **sync:** allow inserting commits into submitted stacks ([e045182](https://github.com/wsehl/bstack/commit/e045182bc3749210b93759769a5599e99b944ead))

## [0.2.0](https://github.com/wsehl/bstack/compare/v0.1.0...v0.2.0) (2026-08-21)


### Features

* add version command ([30d77d1](https://github.com/wsehl/bstack/commit/30d77d1a14c7388892d1f0edf02f795c8ef0f996))

## 0.1.0 (2026-08-21)


### Features

* add initial bstack CLI ([7a150b4](https://github.com/wsehl/bstack/commit/7a150b4ca50c21a7a270c1767565b7cb40074d32))
* configure publishing ([0d47978](https://github.com/wsehl/bstack/commit/0d47978d851d9b4c67772c36659a159fb58306cd))
* update packaging ([fdecf1e](https://github.com/wsehl/bstack/commit/fdecf1ea3c0795f15a4a1465f6a4863cd2eb6d5a))
