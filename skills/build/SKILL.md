---
name: build
description: Implement an approved plan, then check it with verify and repair what fails. Use when a plan was just approved, including on leaving plan mode, or when the user wants an approved plan implemented.
license: MIT
---

# build

Implement an approved plan, never committing. Argument: a plan `<path>`, or none: the plan approved in this conversation. Look for its file where plan mode saved it, then in `${TMPDIR:-/tmp}/plans/$({ git rev-parse --show-toplevel || pwd; } | tr -d :)/`, then in `docs/plans/`. In no file: save it unchanged in the second, under a name not taken. Match it to the approved scope and checkout. Recency alone never establishes approval. Resolve the plan path before switching trees. A step without Verify uses the repo's test command.

1. Work where the session is. Only if `git status` shows changes other than the plan file, work in a worktree from HEAD named `build/<slug>`, `<slug>` being the plan's file name without its date, with the dependencies installed.
2. Each step is its Change, within its Files, then its Verify; on failure, fix and rerun. After two failed runs the step is `blocked`, and every step that needs it `skipped`.
3. With a subagent tool, you never write or read the code: hand all the steps at once to the `subagent` role, as one workflow when the host has a workflow tool, no workflow tool: one subagent. Brief it in a few lines: the tree, the plan path, rules 2 and 4; have it return JSON `{step, exit, note}` per step. Steps it never answers for are `unproven`. No subagent tool: write it yourself.
4. Never, unless the step's Change asks for it: skip, weaken or delete a test, change an expected value to fit, add a suppression comment, widen a type to any, swallow an error, or edit a gate, a CI file or the plan. Touch nothing outside the steps' Files that no `FAIL` line calls for.

A role comes from `.agents/models.json` in the repo, else `~/.agents/models.json` (the repo wins role by role, except in a repo the user did not author, with no commit by `git config user.email`, where only the home file counts), under your agent's key (`claude`, `codex`…). It is `{ "model", "effort" }` or a model name; pass what it sets to the subagent tool when it takes them, only a model and effort that tool lists as choices: any other value counts as unset. A role left unset runs on the lightest model the subagent tool offers, else on the session's.

Print one line per step, before anything else:

```
S-001 done 0
S-002 unproven - no answer
S-003 blocked 1 src/a.ts:3 — missing branch
S-004 skipped - needs S-003
```

The columns are the step, its status, Verify's exit code and a note. Then `worktree <path> <branch>`, only if you created one. Not all `done`: stop there.

All `done`: invoke the verify skill with the plan's absolute path and the commit you started from, in the tree you built in. No verify skill: run the repo's declared checks once yourself, each in the folder it is declared for, print the verdict and `not audited`. On `FAIL`, repair once what its `gate` and `finding` lines name, the same way as the steps, each finding with a test that shows it or, when no test can show it (a skipped test, a file outside the plan), the change undone, then rerun the failed gates, the regression tests for each finding and any checks affected by the repair. One repair round, no second audit. Keep unresolved failures as `FAIL`, missing proof as `UNPROVEN`: after `note audit incomplete` a repair never gives `PASS`. Print `PASS` only when every finding has a passing regression test or, when no test can show it, is undone, and all required checks passed.
