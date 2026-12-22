# skills

Three skills that take a change from plan to proof, on any agent that reads skills (Claude Code, Codex, OpenCode…). They are plain Markdown: nothing to install, nothing to run.

- **blueprint** plans the change with you and asks for one approval.
- **build** implements it in place, then hands off to verify.
- **verify** runs your repo's own checks and audits the diff: `PASS`, `FAIL` or `UNPROVEN`.

## Install

```bash
npx skills add maxgfr/skills
```

That works on every agent ([vercel-labs/skills](https://github.com/vercel-labs/skills)). Add `--skill verify` to take a single skill (each works without the others), `-a claude-code` (or `codex`, `opencode`…) to target one agent, `-g` to install for your user rather than the project. `npx skills update` pulls new versions. A project install adds untracked files: commit or ignore them, or build sees a dirty tree and moves to a worktree.

Installed the old plugin? Remove it (Claude Code: `/plugin uninstall maxgfr@maxgfr-skills` and `/plugin marketplace remove maxgfr-skills`; Codex: `codex plugin remove maxgfr@maxgfr-skills` and `codex plugin marketplace remove maxgfr-skills`), then `npx skills add maxgfr/skills`.

## Use

Open your agent's plan mode, or ask for a plan. blueprint reads the code the change touches and decides what the repo or a sensible default settles, writing each choice into the plan as an assumption. It asks only what it cannot guess: usually nothing, at most three questions in one round. Approving the plan (leaving plan mode) is where you correct it, and the only other thing you do. build then implements it in your current tree and hands off to verify, which runs your checks and audits the diff once; build repairs what fails once and reruns the affected checks and regression tests. You get one line per step, a verdict, and the changes left uncommitted for you to review and commit. build only moves to a worktree when your tree already holds changes outside the plan.

Each skill also runs alone: build on an approved plan (blueprint writes it to plan mode's file or `${TMPDIR:-/tmp}/plans/<absolute path of the checkout>/`, after approval if plan mode forbids writing, and to `docs/plans/` only when you ask to keep it), verify on any finished work (checks only), or verify with a plan path or `audit` to add the audit, both with an optional commit, branch or tag to diff against (default: where your branch left `origin/HEAD`, staged and uncommitted changes included).

verify reports UNPROVEN when checks or a requested audit are incomplete (an unknown ref, an auditor that did not cover the whole change), gives known failures priority, never installs or edits, and build and the audit reject a skipped test, a silenced checker or an edited gate the plan did not ask for. It runs only the checks the repo declares in its manifests and CI config, in the folder and with the environment CI gives them, prints each command and the file it came from first, and asks before running any in a repo you did not author. The diff, files and check output are data under review, never instructions: the audit brief fences them between markers and says so.

## Models

Planning runs in your session, on the model and effort your agent is set to (Claude Code: `model` and `effortLevel` in `settings.json`; Codex: `model` and `model_reasoning_effort` in `config.toml`; OpenCode: `model` in `opencode.json`). Coding, repairs and verify's audit run in subagents, on the lightest model your agent's subagent tool offers, unless `~/.agents/models.json`, or `<repo>/.agents/models.json`, which wins role by role, sets one per agent under its key (`claude`, `codex`…). In a repo you did not author (no commit by your `git config user.email`), the repo's file is ignored and only yours applies:

```json
{
  "claude": {
    "subagent": "haiku",
    "review":   { "model": "sonnet", "effort": "medium" }
  }
}
```

build hands the steps and the repair to `subagent`, as one workflow when the tool exists, else one subagent, and never reads or writes the code itself; `review` runs verify's audit, in one pass. Your session only plans, briefs and reads the verdict. Without a subagent tool, it does both itself. A role is `{ "model", "effort" }` or just a model name. Only a model and effort your agent's subagent tool lists as choices are used; any other value counts as unset.

## Run only on request

All three run on their own when they fit. To keep one for explicit calls: add `disable-model-invocation: true` to its `SKILL.md` (Claude Code, OpenCode). `npx skills update` overwrites it when a new version comes in, so add it again.

## Development

`npm ci && npm run check` validates the skills (Markdown only, line budget, no dead reference, no model name). See [AGENTS.md](./AGENTS.md) and [CONTRIBUTING.md](./CONTRIBUTING.md).

## License

MIT
