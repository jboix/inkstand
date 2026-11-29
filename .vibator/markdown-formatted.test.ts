import assert from 'node:assert/strict';
import { test } from 'node:test';
import { runRule } from 'vibator/testing';
import rule from './markdown-formatted.ts';

test('reports the first line that differs from the remark format', async () => {
  const findings = await runRule(rule, {
    files: { 'docs/guide.md': '# Guide\n\nText.\n\n* one\n* two\n' },
  });
  assert.deepEqual(
    findings.map(({ line, message }) => ({ line, message })),
    [{ line: 5, message: 'The Markdown is not formatted.' }],
  );
});

test('passes a formatted file', async () => {
  const findings = await runRule(rule, {
    files: { 'README.md': '# Readme\n\n- one\n- _two_\n' },
  });
  assert.deepEqual(findings, []);
});
