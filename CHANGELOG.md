## [7.6.6](https://github.com/maxgfr/skills/compare/v7.6.5...v7.6.6) (2026-12-24)


### Bug Fixes

* **validate:** read the description as the installer's parser does ([28b7492](https://github.com/maxgfr/skills/commit/28b749281db1db90788ec8d03c5cfa7e523f7d9d))
* **verify:** do not report the plan kept in the repo as a change outside it ([511ea0e](https://github.com/maxgfr/skills/commit/511ea0e16f71f32d59f273f016e7335452ac15b4))
* **verify:** give a CI step's environment to all its commands ([5961278](https://github.com/maxgfr/skills/commit/596127870a45798448573a8e79ef272e0e1bfef3))
* **verify:** stop a CI step of several lines at its first failure ([5402de4](https://github.com/maxgfr/skills/commit/5402de47c681f8e9ea8fe3d88c834286682944de))

## [7.6.5](https://github.com/maxgfr/skills/compare/v7.6.4...v7.6.5) (2026-12-24)


### Bug Fixes

* keep the drive colon out of the plan folder on Windows ([3a384ad](https://github.com/maxgfr/skills/commit/3a384ad01d909bf08e74ccf8a0fbf63c63c03ee8))

## [7.6.4](https://github.com/maxgfr/skills/compare/v7.6.3...v7.6.4) (2026-12-22)


### Bug Fixes

* keep a partial audit, a hidden edit or another folder's check from giving a PASS ([97543b0](https://github.com/maxgfr/skills/commit/97543b0e94c34cc6a48e9db97049f75f3432318f))
* **validate:** see references with a title or a non-ASCII path ([8b6a474](https://github.com/maxgfr/skills/commit/8b6a474deb26102ec2500b968a3c3fcf4663901c))

## [7.6.3](https://github.com/maxgfr/skills/compare/v7.6.2...v7.6.3) (2026-12-22)


### Bug Fixes

* audit committed changes too, keep a plain build from costing the PASS, and let an approved plan reach build from any plan mode ([6791534](https://github.com/maxgfr/skills/commit/6791534f5f3d344249a58384885f7c08ae79774d))

## [7.6.2](https://github.com/maxgfr/skills/compare/v7.6.1...v7.6.2) (2026-12-19)


### Bug Fixes

* keep plan verification honest when checks or changes are missing ([740828a](https://github.com/maxgfr/skills/commit/740828aa106f1fcc1fbfee473aa804205b461627))

## [7.6.1](https://github.com/maxgfr/skills/compare/v7.6.0...v7.6.1) (2026-12-02)


### Bug Fixes

* verify runs only declared checks, fences the audited data, and ignores a foreign repo's models.json ([#18](https://github.com/maxgfr/skills/issues/18)) ([edf6904](https://github.com/maxgfr/skills/commit/edf690462eeff7c3718cf2929ff5a6867e3fa1df))

# [7.6.0](https://github.com/maxgfr/skills/compare/v7.5.1...v7.6.0) (2026-10-20)


### Features

* install via npx skills only ([#13](https://github.com/maxgfr/skills/issues/13)) ([addf6b7](https://github.com/maxgfr/skills/commit/addf6b782e94e67a9dbf39c571240666f6261503))

## [7.5.1](https://github.com/maxgfr/skills/compare/v7.5.0...v7.5.1) (2026-10-15)


### Bug Fixes

* a role's model is passed only when the subagent tool takes one, else the session's model runs it ([#10](https://github.com/maxgfr/skills/issues/10)) ([b818b36](https://github.com/maxgfr/skills/commit/b818b36f610a406c6ef613c4b0ad163cfc2b21a3))

# [7.5.0](https://github.com/maxgfr/skills/compare/v7.4.0...v7.5.0) (2026-10-15)


### Features

* subagents default to the lightest model, the session only plans, briefs and reads the verdict ([#9](https://github.com/maxgfr/skills/issues/9)) ([691ffa3](https://github.com/maxgfr/skills/commit/691ffa39a9a188fc5b8a80bb3f69907988870156))

# [7.4.0](https://github.com/maxgfr/skills/compare/v7.3.0...v7.4.0) (2026-10-15)


### Features

* lighter build and verify: one workflow on the subagent role, one review pass ([#8](https://github.com/maxgfr/skills/issues/8)) ([d3047f6](https://github.com/maxgfr/skills/commit/d3047f66ff06db851d906c0173b3b152bda6dcbc))

# [7.3.0](https://github.com/maxgfr/skills/compare/v7.2.0...v7.3.0) (2026-10-15)


### Features

* verify audits in a workflow on the scan and review roles, build runs its coders as one workflow ([#7](https://github.com/maxgfr/skills/issues/7)) ([40a7c2c](https://github.com/maxgfr/skills/commit/40a7c2c4ea791fe904e04336a43c1eb9cc84a262))

# [7.2.0](https://github.com/maxgfr/skills/compare/v7.1.0...v7.2.0) (2026-10-12)


### Features

* build supervises and coders on the subagent role write every step and repair ([#6](https://github.com/maxgfr/skills/issues/6)) ([b09e57a](https://github.com/maxgfr/skills/commit/b09e57a987fab7367ab9c167f12daf9c4ddd827f))

# [7.1.0](https://github.com/maxgfr/skills/compare/v7.0.0...v7.1.0) (2026-10-12)


### Features

* subagents take their model and effort from models.json roles ([#5](https://github.com/maxgfr/skills/issues/5)) ([6ff0fb5](https://github.com/maxgfr/skills/commit/6ff0fb542890bb7e15343d801c19b05aa61cb494))

# [7.0.0](https://github.com/maxgfr/skills/compare/v6.2.0...v7.0.0) (2026-10-10)


* feat!: lighter skills: questions in plan mode only, build in place and alone ([#4](https://github.com/maxgfr/skills/issues/4)) ([0e5b31b](https://github.com/maxgfr/skills/commit/0e5b31b6bb42f00e41d1c579ffb1ce1c834a8977))


### BREAKING CHANGES

* models.json is no longer read and tiers are gone; the plan format drops status, Depends on, Preserve and Grounded facts; the build step lines lose the tier column.

# [6.2.0](https://github.com/maxgfr/skills/compare/v6.1.1...v6.2.0) (2026-10-09)


### Features

* **blueprint,build:** keep plans out of the repository unless asked ([#2](https://github.com/maxgfr/skills/issues/2)) ([26d16ca](https://github.com/maxgfr/skills/commit/26d16ca2607560dccb2ffd661b224c12d447ca27))

## [6.1.1](https://github.com/maxgfr/skills/compare/v6.1.0...v6.1.1) (2026-10-09)


### Bug Fixes

* **build:** reviewers judge only their own step, a blocked step goes straight to large, and steps and script pass by reference ([f7e3988](https://github.com/maxgfr/skills/commit/f7e3988db94a31c9cb750285fcf085809d0ba8a9))

# [6.1.0](https://github.com/maxgfr/skills/compare/v6.0.2...v6.1.0) (2026-10-09)


### Features

* build delegates every step to tiered subagents and repairs what verify finds ([06d72c9](https://github.com/maxgfr/skills/commit/06d72c9ce609c002171a9740fc08c64b9afcb940))

## [6.0.2](https://github.com/maxgfr/skills/compare/v6.0.1...v6.0.2) (2026-10-09)


### Bug Fixes

* blueprint routes a described feature, build prints its steps before verify ([8f4ca44](https://github.com/maxgfr/skills/commit/8f4ca4499b3bd5b5d4390dfb6090616012caa280))

## [6.0.1](https://github.com/maxgfr/skills/compare/v6.0.0...v6.0.1) (2026-10-08)


### Bug Fixes

* **build:** say each tier carries its own effort, and that build leaves the worktree uncommitted ([c6e14bf](https://github.com/maxgfr/skills/commit/c6e14bff11de01b2c85e722f71123ab223de2b4f))

# [6.0.0](https://github.com/maxgfr/skills/compare/v5.0.0...v6.0.0) (2026-10-08)


* feat!: the session chooses solo or delegate and each step's tier ([7ec5605](https://github.com/maxgfr/skills/commit/7ec560521bb2ba75223ec76da2ba8c97805730bd))


### BREAKING CHANGES

* the solo and attempts keys of models.json are gone;
only small, medium, large, review and audit are read.

# [5.0.0](https://github.com/maxgfr/skills/compare/v4.1.1...v5.0.0) (2026-10-08)


* feat!: skills are plain Markdown, no scripts ([e5bfe8a](https://github.com/maxgfr/skills/commit/e5bfe8a5a0eac8db65d9a4f2a5c59d34a1cfd14b))


### BREAKING CHANGES

* the skill scripts and the build Workflow are removed; the
skills no longer need Node.

## [4.1.1](https://github.com/maxgfr/skills/compare/v4.1.0...v4.1.1) (2026-10-08)


### Bug Fixes

* **verify:** detect-gates no longer turns CI noise into gates ([ccbc933](https://github.com/maxgfr/skills/commit/ccbc93387d96fc282bb3edec09ce31787056490c))
* **verify:** name tracked files a gate rewrote, and print the gate notes ([78a664d](https://github.com/maxgfr/skills/commit/78a664d78c47e39e6d1dd78926924160cb391777))

# [4.1.0](https://github.com/maxgfr/skills/compare/v4.0.0...v4.1.0) (2026-10-08)


### Features

* short plans built by the session, automatic from plan mode ([0707a71](https://github.com/maxgfr/skills/commit/0707a7143272fa4eb1629cdca217bddb1b459c4c))

# [4.0.0](https://github.com/maxgfr/skills/compare/v3.2.0...v4.0.0) (2026-10-08)


* feat!: lean skills, one approval, build chains into verify ([1bab66b](https://github.com/maxgfr/skills/commit/1bab66b5dae5ff0fb6f7e3a680f958bda8f1cc1a))


### BREAKING CHANGES

* the `auto` and `then verify` arguments are gone (the chain
is automatic), and the build workflow no longer returns `next`.

# [3.2.0](https://github.com/maxgfr/skills/compare/v3.1.0...v3.2.0) (2026-10-08)


### Features

* automatic skills, one-call reviews, verify in the build worktree ([0e19c78](https://github.com/maxgfr/skills/commit/0e19c78c089987c08045dd3d4781ef5088a6bbe9))

# [3.1.0](https://github.com/maxgfr/skills/compare/v3.0.0...v3.1.0) (2026-10-08)


### Features

* **build:** one reviewer per wave, worktree from local HEAD, plan Verify commands checked ([e7ee07e](https://github.com/maxgfr/skills/commit/e7ee07ee38fc1714a4e79871afe35377557ec722))
* configure each tier's model and effort, and which tier does which job ([d0c4451](https://github.com/maxgfr/skills/commit/d0c44516ced87b9bf8736ecae06dda9a4ebed081))

# [3.0.0](https://github.com/maxgfr/skills/compare/v2.1.0...v3.0.0) (2026-10-08)


* feat!: minimal skills on abstract model tiers ([d72e240](https://github.com/maxgfr/skills/commit/d72e2407e1b10c363a3ef058d89e7060448faf00))


### Bug Fixes

* **build:** keep a forbidden-repair stop to one short line ([05b2657](https://github.com/maxgfr/skills/commit/05b265774385eed43bf0b698fc0935c05ee5d8b6))
* **verify:** show the line that explains a failed gate ([d751eae](https://github.com/maxgfr/skills/commit/d751eae8ee668a777734322472d75aa85ffd130e))


### Features

* **verify:** gates only by default, skip gates an aggregate already runs ([19cfdab](https://github.com/maxgfr/skills/commit/19cfdabe840cdca7f281771299bdee89f08557d6))


### BREAKING CHANGES

* `build peer`, `blueprint crosscheck`, `blueprint grill`,
`verify light|normal|deep|report|crosscheck` and the verify/build config
files are gone. Map tiers to models in .agents/models.json instead.

# [2.1.0](https://github.com/maxgfr/skills/compare/v2.0.2...v2.1.0) (2026-10-08)


### Features

* **skills:** let the agent invoke blueprint, build and verify on request ([08e063f](https://github.com/maxgfr/skills/commit/08e063fc16e0dcb62617625e7d6228ac33636c0a))

## [2.0.2](https://github.com/maxgfr/skills/compare/v2.0.1...v2.0.2) (2026-09-09)


### Bug Fixes

* **skills:** preserve manual invocation across agent hosts ([05cab73](https://github.com/maxgfr/skills/commit/05cab737e8a294fe9e9d82d1f2f36bb243de0ce5))

## [2.0.1](https://github.com/maxgfr/skills/compare/v2.0.0...v2.0.1) (2026-09-09)


### Bug Fixes

* require reproducible regression checks in compact plans ([434e03f](https://github.com/maxgfr/skills/commit/434e03f6fde6b4cdd56bc143d627d58d627e4bf4))
* verify installed plugin version and label structural host tests ([c8fd2d6](https://github.com/maxgfr/skills/commit/c8fd2d6014faa2b1e9f27b3fc065a1fd13ca9d22))

# [2.0.0](https://github.com/maxgfr/skills/compare/v1.4.0...v2.0.0) (2026-09-07)


* feat!: make the default skill flow explicit and lightweight ([1261c2f](https://github.com/maxgfr/skills/commit/1261c2f0ef5abeff2e074b7f98351dbd68ccb7a2))


### BREAKING CHANGES

* blueprint, build, and verify now require explicit invocation, and verify defaults to a one-shot gates-only run.

# [1.4.0](https://github.com/maxgfr/skills/compare/v1.3.3...v1.4.0) (2026-09-03)


### Features

* add native Codex plugin support ([78aac27](https://github.com/maxgfr/skills/commit/78aac27133c1e99525465b2bf7652f5b89bec111))

## [1.3.3](https://github.com/maxgfr/skills/compare/v1.3.2...v1.3.3) (2026-09-02)


### Bug Fixes

* **verify:** judge a package.json on its scripts, not on which line changed ([4295830](https://github.com/maxgfr/skills/commit/42958304362ac9a6e088866af45e5bbec5f79e73))

## [1.3.2](https://github.com/maxgfr/skills/compare/v1.3.1...v1.3.2) (2026-09-02)


### Bug Fixes

* **build:** stop retrying a peer step with a prompt that cannot carry the feedback ([8260328](https://github.com/maxgfr/skills/commit/8260328e9561e5904a25bdb855f9c12e46710141))

## [1.3.1](https://github.com/maxgfr/skills/compare/v1.3.0...v1.3.1) (2026-09-02)


### Bug Fixes

* **build:** tell an agent that never ran from a step that failed review ([1e78203](https://github.com/maxgfr/skills/commit/1e78203a75fb951aa759bc1bbe7887bcd1af39e2))
* **verify:** refuse a package.json whose scripts block was deleted wholesale ([0de7c1a](https://github.com/maxgfr/skills/commit/0de7c1adb507393e2b594accbc4757aa407bc0ab))

# [1.3.0](https://github.com/maxgfr/skills/compare/v1.2.0...v1.3.0) (2026-09-02)


### Bug Fixes

* bound the peer auth check by the run budget and minify the schema argument ([30aae79](https://github.com/maxgfr/skills/commit/30aae7916c3c7ce14129a89f5eff60a13a018f84))
* **verify:** build the untracked patch in-process, blank each line once ([8606f73](https://github.com/maxgfr/skills/commit/8606f73777cd23178577ddf7300842995fd40560))
* **verify:** cap what the report agent is handed ([77e44dd](https://github.com/maxgfr/skills/commit/77e44dddc3ae3af9fa33866f50273d961e22bb9a))
* **verify:** read each manifest once in detect-gates, and stop denying concurrently ([3053e83](https://github.com/maxgfr/skills/commit/3053e838a3f8a285dc5e37dc977660fc54f65817))
* **verify:** scope the package.json gate rule to scripts, catch renamed CI files, resolve the plan path ([8d7f1bd](https://github.com/maxgfr/skills/commit/8d7f1bd4ed26051e14e7f849d7fe1c7938acb7e6))


### Features

* add build — execute an approved plan step by step, guarded, then hand off to verify ([dcfef56](https://github.com/maxgfr/skills/commit/dcfef5649f1580b43d1ec36df053fae4062deb19))
* add using-maxgfr and the session-start and stop hooks ([4edf0cf](https://github.com/maxgfr/skills/commit/4edf0cf4c76e466245c007bb20d8af83c4845017))
* **blueprint:** auto mode chains build and verify after approval ([3ae97af](https://github.com/maxgfr/skills/commit/3ae97afe8fe462b0d5bb265b25a790a830bf113c))
* enforce the SKILL.md line budget, validate hooks, trim verify's router ([3951423](https://github.com/maxgfr/skills/commit/39514236469eb1bce69e77c64a7e86037ac77e3d))

# [1.2.0](https://github.com/maxgfr/skills/compare/v1.1.2...v1.2.0) (2026-09-01)


### Bug Fixes

* close the seams between blueprint, verify and the peer crosscheck ([eb3e276](https://github.com/maxgfr/skills/commit/eb3e276fdf52093b4b59e4bae4209eca6dda2d2f))


### Features

* add blueprint, and an opt-in peer crosscheck for both skills ([c022f7e](https://github.com/maxgfr/skills/commit/c022f7e77a8a4e0a761c992ba2bddac5e2dde6f9))

## [1.1.2](https://github.com/maxgfr/skills/compare/v1.1.1...v1.1.2) (2026-08-25)


### Bug Fixes

* make verify compatible with Codex ([aa8d8e1](https://github.com/maxgfr/skills/commit/aa8d8e1725609d3c278d2e468c8e74c1e68bf9b9))

## [1.1.1](https://github.com/maxgfr/skills/compare/v1.1.0...v1.1.1) (2026-08-16)


### Bug Fixes

* **verify:** make the default tier do the job, not just run the gates ([8a94e71](https://github.com/maxgfr/skills/commit/8a94e711cf36b2974acaabf50bea30c5da61e219))

# [1.1.0](https://github.com/maxgfr/skills/compare/v1.0.0...v1.1.0) (2026-08-16)


### Features

* **verify:** make the gates-only tier the default, and stop pinning models ([eb26307](https://github.com/maxgfr/skills/commit/eb263075b677f735fddd1e66f08f1f230737ba8a))

# 1.0.0 (2026-08-16)


### Bug Fixes

* stop reading a nested path as a skill-relative reference ([53f511f](https://github.com/maxgfr/skills/commit/53f511f7b7e4282552d6e6611c176e7006c4b8bf))
* take the listing cap from the docs, and stop rejecting valid triggers ([bc6a616](https://github.com/maxgfr/skills/commit/bc6a616d0954f9e5412e7b1af6aa862cc2753426))
* **verify:** scope each guard rule to where a cheat can actually live ([bd5118a](https://github.com/maxgfr/skills/commit/bd5118abf57a8948934a7b1e6320675c1cb976a5))


### Features

* namespace the plugin as maxgfr, so the skill is /maxgfr:verify ([2e2ba03](https://github.com/maxgfr/skills/commit/2e2ba036f340dc95de24db237b414707a7aff987))
* release with semantic-release instead of changesets ([10e8802](https://github.com/maxgfr/skills/commit/10e8802b8f6ef25a33658628400864915255e7ed))
* the verify skill ([fc6ab09](https://github.com/maxgfr/skills/commit/fc6ab097e2b0e4863e652f8dade3f3c7e5f13b14))
* **verify:** add cost tiers so a quick pass is not a full audit ([09e3371](https://github.com/maxgfr/skills/commit/09e337172bc84694f2c795cd5b9629c840c581d5))
* **verify:** detect the repo's own aggregate check gate ([f902fe9](https://github.com/maxgfr/skills/commit/f902fe99cd38f6fd71cb5ae014a0a0e864c1fb55))
