// The bump comes from these patterns, so a subject quoting a header must not pass for one.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const config = JSON.parse(readFileSync(new URL('../.releaserc.json', import.meta.url), 'utf8'))

test('a `!` after the type or its scope is breaking, and nowhere else', () => {
  const parsers = config.plugins.flatMap((p) => p[1]?.parserOpts ?? [])
  assert.equal(parsers.length, 2)
  for (const { headerPattern, breakingHeaderPattern } of parsers) {
    const parse = (header) => [...(new RegExp(headerPattern).exec(header)?.slice(1, 3) ?? []), new RegExp(breakingHeaderPattern).test(header)]
    assert.deepEqual(parse('feat: x'), ['feat', undefined, false])
    assert.deepEqual(parse('fix(core): x'), ['fix', 'core', false])
    assert.deepEqual(parse('feat!: x'), ['feat', undefined, true])
    assert.deepEqual(parse('fix(core)!: x'), ['fix', 'core', true])
    assert.deepEqual(parse('fix(parser): accept feat(api)!: in headers'), ['fix', 'parser', false])
  }
})
