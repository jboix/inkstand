import assert from 'node:assert/strict';
import { test } from 'node:test';
import { runRule } from 'vibator/testing';
import rule from './no-conflict-markers.ts';

test('reports the first marker of a file', async () => {
  const findings = await runRule(rule, {
    files: { 'a.ts': 'one\n<<<<<<< HEAD\ntwo\n=======\nthree\n>>>>>>> b\n' },
  });
  assert.deepEqual(
    findings.map(({ line }) => line),
    [2],
  );
});

test('passes a run of equals signs inside a line of text', async () => {
  const findings = await runRule(rule, {
    files: { 'a.md': '# Title\n\nA ======= B\n' },
  });
  assert.deepEqual(findings, []);
});
