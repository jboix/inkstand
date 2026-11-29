import assert from 'node:assert/strict';
import { test } from 'node:test';
import { runRule } from 'vibator/testing';
import rule from './writing-style.ts';

/** An em-dash, built from its code point so this file does not contain one. */
const DASH = String.fromCodePoint(0x2014);

test('reports an em-dash in a document and in a source string', async () => {
  const findings = await runRule(rule, {
    files: {
      'README.md': `# Readme\n\nFast ${DASH} and small.\n`,
      'src/a.ts': `export const text = 'one ${DASH} two';\n`,
    },
  });
  const found = findings.map(
    ({ file, line }) => `${file?.split('/').pop()}:${line}`,
  );
  assert.deepEqual(found.sort(), ['README.md:3', 'a.ts:1']);
});

test('passes plain punctuation', async () => {
  const findings = await runRule(rule, {
    files: { 'README.md': '# Readme\n\nFast, and small.\n' },
  });
  assert.deepEqual(findings, []);
});
