#!/usr/bin/env node
// validate-skills.mjs — the repo's own gate. One dependency: `yaml`, pinned to
// the version the skills installer parses frontmatter with, so a SKILL.md this
// gate passes is one the installer reads.
//
// A skill that never triggers is dead weight, and a skill pointing at a file
// that does not exist wastes a real agent's turn discovering it. Both are
// caught here, in CI, before anyone installs the thing.
//
// Usage: node scripts/validate-skills.mjs [--quiet]

import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs'
import { join, dirname, basename, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parse } from 'yaml'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const quiet = process.argv.includes('--quiet')

// Claude Code's skill listing caps each entry's combined description +
// when_to_use at this many characters, then truncates.
export const LISTING_CAP = 1536

// A description routes if it says when to invoke the skill. That can be phrased
// several ways; only demanding "Use when" flags perfectly good skills.
export const TRIGGER =
  /\buse\s+(when|this|for)\b|\btriggers?\b\s*[:—-]|\binvoke\s+(when|this|it|without)\b|\bwhen the user\b|\buse it when\b|\bfor when\b/i
// The references a SKILL.md points at, which must resolve inside the skill.
// The lookbehind matters: without it `.github/references/x.md` yields a bare
// `references/x.md`, which is then looked for inside the skill and reported
// missing — flagging a path that is perfectly correct as written.
export function extractReferences(body) {
  const refs = new Set()
  const add = (target) => {
    const path = decode(target.replace(/^<|>$/g, '').replace(/[?#].*$/, '')).replace(/^\.\//, '')
    if (path.endsWith('.md') && !/^[a-z][a-z0-9+.-]*:|^\/\//i.test(path)) refs.add(path)
  }
  // A link, inline or as a definition: its target, bare or in <>, then an optional title.
  const target = String.raw`\s*(<[^<>\n]*>|(?:[^()\n]|\([^()\n]*\))+?)`
  const title = String.raw`(?:\s+(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\([^()]*\)))?`
  for (const m of body.matchAll(new RegExp(String.raw`\]\(${target}${title}\s*\)`, 'g'))) add(m[1])
  for (const m of body.matchAll(new RegExp(String.raw`^ {0,3}\[[^\]\n]+\]:${target}${title}[ \t]*$`, 'gm'))) add(m[1])
  // A path in prose or in a code span, letters of any script included.
  for (const m of body.matchAll(/(?<![\p{L}\p{M}\p{N}_/.%-])((?:\.\/)?references\/[\p{L}\p{M}\p{N}._%/-]+\.md)(?![\p{L}\p{M}\p{N}_])/gu)) add(m[1])
  return refs
}

// `%C3%A9quipe.md` names `équipe.md`; a stray `%` is part of the name.
function decode(path) {
  try {
    return decodeURIComponent(path)
  } catch {
    return path
  }
}

// A skill is instructions, nothing to install or run: SKILL.md and
// references/*.md. Anything else fails, so the skills stay light.
export const SKILL_FILE = /^(SKILL\.md|references\/[^/]+\.md)$/

// A model reads the whole SKILL.md every time the skill triggers. Past this
// many lines the excess belongs in references/, loaded only when a phase needs
// it — AGENTS.md says so, and a budget nobody enforces is a budget nobody keeps.
export const SKILL_LINE_BUDGET = 50

// Model families the skills must never name. Matched only here, so the skills
// themselves stay free of every name on the list.
export const MODEL_NAME = /\b(?:haiku|sonnet|opus|fable|gpt-\d[\w.-]*|gemini[\w.-]*|llama[\w.-]*|mistral|qwen[\w.-]*|deepseek[\w.-]*)\b/i

function walk(dir, out = []) {
  if (!existsSync(dir)) return out
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry)
    if (statSync(full).isDirectory()) walk(full, out)
    else out.push(full)
  }
  return out
}

let problems = []
let checked = []
let rootDir = root

function fail(file, message) {
  problems.push({ file: relative(rootDir, file), message })
}

// ------------------------------------------------------------- discovery

function findSkills(dir, out = []) {
  if (!existsSync(dir)) return out
  for (const entry of readdirSync(dir)) {
    if (entry === 'node_modules' || entry.startsWith('.')) continue
    const full = join(dir, entry)
    if (!statSync(full).isDirectory()) continue
    if (existsSync(join(full, 'SKILL.md'))) out.push(full)
    else findSkills(full, out)
  }
  return out
}

// ----------------------------------------------------------- frontmatter

function parseFrontmatter(text, file) {
  if (!text.startsWith('---\n')) {
    fail(file, 'SKILL.md must open with a YAML frontmatter block (---).')
    return null
  }
  const end = text.indexOf('\n---', 4)
  if (end === -1) {
    fail(file, 'Frontmatter block is never closed.')
    return null
  }
  const block = text.slice(4, end)
  const fields = {}
  let currentKey = null
  for (const line of block.split('\n')) {
    const m = /^([a-zA-Z0-9_-]+):\s*(.*)$/.exec(line)
    if (m) {
      currentKey = m[1]
      fields[currentKey] = m[2].trim()
    } else if (currentKey && /^\s+\S/.test(line)) {
      fields[currentKey] += ' ' + line.trim()
    }
  }
  for (const key of Object.keys(fields)) {
    fields[key] = fields[key].replace(/^["']|["']$/g, '')
  }
  return { fields, block, body: text.slice(end + 4) }
}

// The parser above is lenient; the skills installer is not. It reads the block
// with `parse` from the `yaml` package, default options, and skips any skill
// whose frontmatter throws — a colon in a plain value, a bad escape in double
// quotes, a duplicate key — or whose name or description is not a string. So the block goes through that same parser, pinned to
// the installer's version, rather than a hand-written approximation of it.
export function yamlProblems(block) {
  const hint =
    'The skills installer parses frontmatter with this same YAML parser and would skip the skill. Quote the value (single quotes, doubling any \' inside) or fix the YAML.'
  let data
  try {
    data = parse(block)
  } catch (err) {
    return [`frontmatter is not valid YAML: ${String(err.message).split('\n')[0].replace(/:$/, '')}. ${hint}`]
  }
  if (data === null || typeof data !== 'object' || Array.isArray(data))
    return [`frontmatter does not parse to a mapping of keys to values. ${hint}`]
  // The installer also skips a skill whose name or description parses to anything but a string.
  const notStrings = ['name', 'description'].filter((key) => key in data && typeof data[key] !== 'string')
  if (notStrings.length) return [`frontmatter ${notStrings.map((key) => `"${key}"`).join(' and ')} must parse to a string. ${hint}`]
  return []
}

// ---------------------------------------------------------------- checks

// Importing this file for its constants must not run the validation: the run
// ends in process.exit(1), which would kill an importing test file outright —
// reporting the test as the failure and never running its assertions.
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main()

function main() {
  const { problems, checked } = validate(root)
  if (problems.length) {
    console.error(`\n✗ ${problems.length} problem${problems.length > 1 ? 's' : ''}\n`)
    for (const p of problems) console.error(`  ${p.file}\n    ${p.message}`)
    console.error('')
    process.exit(1)
  }
  if (!quiet) console.log(`✓ ${checked.length} skill(s) valid: ${checked.join(', ')}`)
}

// Validates the repo at `dir` and returns what it found, so the rules can be
// exercised against a fixture tree instead of only against this repo.
export function validate(dir = root) {
  rootDir = dir
  problems = []
  checked = []
  const skillDirs = findSkills(join(rootDir, 'skills'))

  if (!skillDirs.length) problems.push({ file: 'skills/', message: 'No SKILL.md found anywhere.' })

  for (const dir of skillDirs) {
    const file = join(dir, 'SKILL.md')
    const text = readFileSync(file, 'utf8')
    const parsed = parseFrontmatter(text, file)
    if (!parsed) continue
    const { fields, block, body } = parsed
    const dirName = basename(dir)
    checked.push(dirName)

    const yaml = yamlProblems(block)
    for (const message of yaml) fail(file, message)
    // The values as the installer reads them: ` #` in a plain one starts a comment.
    if (!yaml.length) for (const [key, value] of Object.entries(parse(block))) if (typeof value === 'string') fields[key] = value

    const lineCount = text.replace(/\n$/, '').split('\n').length
    if (lineCount > SKILL_LINE_BUDGET)
      fail(
        file,
        `is ${lineCount} lines — ${lineCount - SKILL_LINE_BUDGET} past the ${SKILL_LINE_BUDGET}-line budget. SKILL.md is a router; move the excess into references/ and link it.`,
      )

    if (!fields.name) fail(file, 'Frontmatter is missing "name".')
    else if (fields.name !== dirName)
      fail(file, `name "${fields.name}" does not match its directory "${dirName}".`)
    else if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(fields.name))
      fail(file, `name "${fields.name}" must be lowercase kebab-case.`)

    const desc = fields.description
    if (!desc) fail(file, 'Frontmatter is missing "description".')
    else {
      if (desc.length < 40)
        fail(
          file,
          `description is ${desc.length} chars — too short to route on. Say when to use it.`,
        )

      // Claude Code truncates a listing entry's combined description + when_to_use
      // at 1,536 characters (skillListingMaxDescChars). Past that the tail is
      // simply never seen, so triggers hidden at the end stop working.
      const listed = desc.length + (fields.when_to_use || '').length
      if (listed > LISTING_CAP)
        fail(
          file,
          `description + when_to_use is ${listed} chars — ${listed - LISTING_CAP} past the ${LISTING_CAP}-char listing cap, so the tail is truncated. Put the key use case first and cut the rest.`,
        )

      if (!TRIGGER.test(desc + ' ' + (fields.when_to_use || '')))
        fail(
          file,
          'description must state when to invoke it ("Use when ...", "Triggers: ...", "Invoke when ..."), otherwise the agent cannot decide to run it.',
        )
    }

    const referenced = extractReferences(body)
    const linked = new Set([...referenced].map((ref) => resolve(dir, ref).normalize()))

    for (const ref of referenced) {
      const target = resolve(dir, ref)
      const local = relative(dir, target)
      if (local.startsWith('..' + sep) || local === '..')
        fail(file, `references a file outside the installable skill: ${ref}`)
      else if (!existsSync(target) || !statSync(target).isFile()) fail(file, `references a file that does not exist: ${ref}`)
    }

    for (const path of walk(dir)) {
      const rel = relative(dir, path).split(sep).join('/')
      if (!SKILL_FILE.test(rel))
        fail(path, 'is not Markdown. A skill holds SKILL.md and references/*.md only.')
    }

    // References should not be orphans — an unlinked reference is one the agent never reads.
    const refDir = join(dir, 'references')
    if (existsSync(refDir)) {
      for (const entry of readdirSync(refDir)) {
        if (!entry.endsWith('.md')) continue
        if (!body.includes(`references/${entry}`) && !linked.has(join(refDir, entry).normalize()))
          fail(file, `references/${entry} exists but SKILL.md never points at it.`)
      }
    }
  }

  // ------------------------------------------------------------ model names

  // Skills speak in roles (subagent, review). A model name belongs in the
  // user's models.json; one that leaks into skills/ pins every host to it.
  for (const file of walk(join(rootDir, 'skills'))) {
    const text = readFileSync(file, 'utf8')
    const m = MODEL_NAME.exec(text)
    if (m) fail(file, `names the model "${m[0]}". Use a role (subagent, review); names live only in models.json.`)
  }

  return { problems, checked }
}
