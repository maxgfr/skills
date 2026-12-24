// The commands the skills prescribe, taken from the Markdown and run on
// throwaway repositories. A rule stated only in prose is out of reach here:
// those are pinned by wording, in skills-contract.test.mjs and at the end.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, mkdirSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const read = (file) => readFileSync(join(dirname(fileURLToPath(import.meta.url)), '..', file), 'utf8')
const spans = (text) => [...text.matchAll(/`([^`\n]+)`/g)].map((m) => m[1])
const one = (list, what) => {
  assert.equal(list.length, 1, `${what}: ${JSON.stringify(list)}`)
  return list[0]
}

// The environment holds no git setting of the machine, nor of a hook running these tests.
const env = Object.fromEntries(Object.entries(process.env).filter(([name]) => !name.startsWith('GIT_')))
Object.assign(env, { GIT_CONFIG_GLOBAL: '/dev/null', GIT_CONFIG_NOSYSTEM: '1' })
for (const who of ['AUTHOR', 'COMMITTER']) Object.assign(env, { [`GIT_${who}_NAME`]: 't', [`GIT_${who}_EMAIL`]: 't@example.com' })

const sh = (cwd, command, extra = {}) => {
  const { status, stdout, stderr } = spawnSync('bash', ['-c', command], { cwd, env: { ...env, ...extra }, encoding: 'utf8' })
  return { status, out: stdout.trim(), err: stderr }
}
const ok = (cwd, command) => {
  const run = sh(cwd, command)
  assert.equal(run.status, 0, `${command}: ${run.err}`)
  return run.out
}

const withDir = (body) => {
  const dir = realpathSync(mkdtempSync(join(tmpdir(), 'prescribed-')))
  try {
    body(dir)
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
}

// A repository whose origin/HEAD is its first commit, with a CI gate to weaken.
const withRepo = (body) =>
  withDir((dir) => {
    writeFileSync(join(dir, 'ci.yml'), 'run: npm ci\n')
    writeFileSync(join(dir, 'README.md'), 'hello\n')
    writeFileSync(join(dir, 'CHANGELOG.md'), 'none\n')
    ok(dir, 'git init -q -b main && git add . && git commit -qm base && git tag v1')
    ok(dir, 'git update-ref refs/remotes/origin/main HEAD && git symbolic-ref refs/remotes/origin/HEAD refs/remotes/origin/main')
    body(dir, (file, text) => writeFileSync(join(dir, file), text))
  })

const verify = read('skills/verify/SKILL.md')
const range = verify.slice(verify.indexOf('2. **Diff.**'), verify.indexOf('3. **Audit.**'))

// What verify's diff step gives the auditor, or null when the audit is incomplete.
function prescribedDiff(dir, ref) {
  const prescribed = spans(range)
  const resolveRef = one(prescribed.filter((s) => s.startsWith('git rev-parse') && s.includes('<ref>')), 'the command that resolves <ref>')
  const mergeBase = one(prescribed.filter((s) => s.startsWith('git merge-base')), 'the command that finds the merge base')
  let base = sh(dir, ref === undefined ? mergeBase : resolveRef.replace('<ref>', ref))
  if (ref === undefined && base.status !== 0) base = { status: 0, out: 'HEAD' }
  if (base.status !== 0) return null
  const diffs = prescribed.filter((s) => s.startsWith('git diff ') && s.includes('<base>'))
  assert.ok(diffs.includes('git diff <base>'), `the diff commands: ${JSON.stringify(diffs)}`)
  return diffs.map((command) => ok(dir, command.replace('<base>', base.out))).join('\n')
}

test('the prescribed diff shows a gate edit wherever it is: committed, staged or in the working copy', () => {
  const weaken = {
    'in the working copy': 'true',
    'staged, the working copy restored': 'git add ci.yml && git restore --source=HEAD --worktree ci.yml',
    'committed, the working copy restored': 'git commit -qam weaken && git restore --source=v1 --worktree ci.yml',
    'committed, the working copy and the index restored': 'git commit -qam weaken && git restore --source=v1 --worktree --staged ci.yml',
    'committed, then another file edited': 'git commit -qam weaken && echo more >> README.md',
  }
  for (const [where, command] of Object.entries(weaken))
    for (const ref of [undefined, 'v1'])
      withRepo((dir, write) => {
        write('ci.yml', 'run: true\n')
        ok(dir, command)
        assert.match(prescribedDiff(dir, ref), /^\+run: true$/m, `${where}, ref ${ref}`)
      })
})

test('without origin/HEAD the prescribed diff falls back to HEAD', () => {
  withRepo((dir, write) => {
    ok(dir, 'git symbolic-ref --delete refs/remotes/origin/HEAD')
    write('README.md', 'changed\n')
    assert.match(prescribedDiff(dir), /^\+changed$/m)
  })
})

test('a ref that is a file name, a range or unknown is no base, and a real one is', () => {
  withRepo((dir, write) => {
    write('README.md', 'changed\n')
    for (const ref of ['CHANGELOG.md', 'README.md', 'v1..HEAD', 'nope', '']) assert.equal(prescribedDiff(dir, ref), null, ref)
    for (const ref of ['v1', 'main', 'HEAD', ok(dir, 'git rev-parse HEAD')]) assert.match(prescribedDiff(dir, ref), /^\+changed$/m, ref)
  })
  assert.ok(!spans(range).some((s) => /^git diff .*<ref>/.test(s)), 'the ref as typed never reaches git diff')
})

test('the prescribed form of a check runs it in its folder, with its environment', () => {
  const form = one(spans(verify).filter((s) => s.startsWith('cd <dir> && ')), 'the form of a check outside the root')
  withDir((dir) => {
    mkdirSync(join(dir, 'service'))
    writeFileSync(join(dir, 'check.js'), 'process.exit(0)\n')
    writeFileSync(join(dir, 'service', 'check.js'), 'process.exit(process.env.STRICT ? 3 : 1)\n')
    const command = form.replace('<dir>', 'service').replace('NAME=value', 'STRICT=1').replace('<cmd>', 'node check.js')
    assert.equal(sh(dir, 'node check.js').status, 0, 'the root script passes')
    assert.equal(sh(dir, command).status, 3, command)
    // A step is often several commands: the environment is for all of them.
    const compound = form.replace('<dir>', 'service').replace('NAME=value', 'STRICT=1').replace('<cmd>', 'true && node check.js')
    assert.equal(sh(dir, compound).status, 3, compound)
  })
})

test('the prescribed form stops a step of several lines at its first failure, as a CI runner does', () => {
  const form = one(spans(verify).filter((s) => s.startsWith('cd <dir> && ')), 'the form of a check')
  withDir((dir) => {
    const command = (lines) => form.replace('<dir>', '.').replace('NAME=value', 'A=1').replace('<cmd>', lines)
    assert.notEqual(sh(dir, command('false\ntrue')).status, 0, 'the first line fails')
    assert.notEqual(sh(dir, command('true\nfalse\ntrue')).status, 0, 'the second line fails')
    assert.equal(sh(dir, command('true\nfalse || true')).status, 0, 'a failure the step handles is none')
  })
})

test('two checkouts with the same name keep their plans apart, and build looks where blueprint writes', () => {
  const folder = (file) => one(spans(read(file)).filter((s) => s.startsWith('${TMPDIR')).map((s) => s.replace(/<YYYY.*$/, '')), file)
  const blueprint = folder('skills/blueprint/SKILL.md')
  assert.equal(folder('skills/build/SKILL.md'), blueprint)
  withDir((dir) => {
    const at = (cwd) => sh(join(dir, cwd), `echo "${blueprint}"`, { TMPDIR: '/tmp' }).out
    for (const name of ['client/shop', 'server/shop']) ok(dir, `mkdir -p ${name}/src && git init -q ${name}`)
    for (const name of ['a/notes', 'b/notes']) ok(dir, `mkdir -p ${name}`)
    const all = ['client/shop', 'server/shop', 'a/notes', 'b/notes'].map(at)
    assert.equal(new Set(all).size, 4, all.join('\n'))
    assert.equal(at('client/shop/src'), at('client/shop'), 'one folder per checkout, from any directory in it')
    // git on Windows starts the path with a drive, and no folder there takes a colon in its name
    const drive = `git() { echo C:/work/shop; }; echo "${blueprint}"`
    assert.equal(ok(dir, `TMPDIR=/tmp; ${drive}`), '/tmp/plans/C/work/shop/')
  })
})

// Prose only: these pin the wording and prove nothing about what an agent does with it.
test('an audit that left something out says so, and cannot end in PASS', () => {
  const brief = read('skills/verify/references/audit.md')
  assert.doesNotMatch(brief, /at most \d/i, 'no cap on the findings')
  const answer = JSON.parse(brief.match(/Return JSON only: (\{.*\}\]\})/)[1])
  assert.equal(answer.complete, true)
  assert.match(brief, /complete false if you did not review the whole change or left a finding out/)
  assert.match(verify, /without `"complete": true` is an incomplete audit/)
  assert.match(verify, /`UNPROVEN`:[^.]*requested audit is missing or incomplete/)
  const build = read('skills/build/SKILL.md')
  const note = one(spans(verify).filter((s) => s.startsWith('note audit')), 'the line verify prints')
  assert.ok(build.includes(`after \`${note}\` a repair never gives \`PASS\``), 'build keeps UNPROVEN after repairing an incomplete audit')
})

test('the approved plan, kept in the repo, is not a change outside the plan', () => {
  assert.match(read('skills/verify/references/audit.md'), /a file changed outside the steps' Files \(the plan's own file, new in the diff, is not one\)/)
})

test('verify runs a CI step in its working-directory', () => {
  assert.match(verify, /a CI step in its `working-directory`/)
})
