import { test } from 'node:test'
import assert from 'node:assert/strict'
import { exists, json, read, readSkill, MCP_TOOLS } from '../scripts/manifest-helpers.mjs'

const reference = 'skills/sth/reference/corrections.md'

test('regression prevention takes precedence over publishing or overwriting', () => {
  const { text } = readSkill('sth')
  assert.ok(exists(reference))
  assert.match(text.split('**Save or share:**')[0], /reference\/corrections\.md/)
  assert.match(readSkill('sth-library').text, /sth\/reference\/corrections\.md/)
  assert.match(read(reference), /Never use\s+`library_save`, `library_update`/)
  assert.match(read(reference), /Never upload the conversation/)
})

test('the mock and the private workflow use the same receipt and require human review', () => {
  const flow = read(reference)
  const mocks = json('evals/mocks/sth/_tools.json').tools
  for (const [name, required] of [
    ['skill_correction', ['item_id', 'updated_at', 'test', 'replacement']],
    ['skill_regression', ['id', 'check_id', 'confirmed_calls']],
  ]) {
    assert.ok(MCP_TOOLS.includes(name))
    assert.ok(flow.includes(name))
    assert.deepEqual(mocks.find(mock => mock.name === name).inputSchema.required, required)
  }
  assert.match(flow, /explicit\s+consent covering this transfer and budget/)
  assert.match(flow, /Another authorized person must then accept/)
  assert.match(flow, /Never click, submit or accept/)
  assert.match(flow, /regression.*failed.*unchanged.*inconclusive/)
})

test('the local Codex flow binds export and import to the same consent', () => {
  const flow = read(reference)
  const tool = json('evals/mocks/sth/_tools.json').tools.find(entry => entry.name === 'skill_regression')
  assert.equal(tool.inputSchema.properties.export_codex.type, 'boolean')
  assert.equal(tool.inputSchema.properties.codex_report.type, 'string')
  assert.match(flow, /export_codex: true/)
  assert.match(flow, /sth check --codex-job - --calls N --json/)
  assert.match(flow, /unmodified JSON report/)
  assert.match(flow, /Never switch from an approved ChatGPT/)
  assert.match(flow, /Do not copy Codex credentials/)
})
