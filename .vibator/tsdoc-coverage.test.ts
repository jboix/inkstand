import assert from 'node:assert/strict';
import { test } from 'node:test';
import { runRule } from 'vibator/testing';
import rule from './tsdoc-coverage.ts';

/**
 * Runs the rule on one source file.
 *
 * @param content - The TypeScript text.
 * @returns The message of each finding.
 */
async function check(content: string) {
  const findings = await runRule(rule, { files: { 'src/a.ts': content } });
  return findings.map(({ message }) => message);
}

test('reports a function without TSDoc', async () => {
  assert.deepEqual(await check('export function a() {}\n'), [
    'a: needs a TSDoc block',
  ]);
});

test('reports a missing @param and a missing @returns', async () => {
  const source =
    '/** Adds. */\nexport const add = (a: number, b: number) => a + b;\n';
  assert.deepEqual(await check(source), [
    'add: missing @param for "a"',
    'add: missing @param for "b"',
    'add: missing @returns',
  ]);
});

test('checks class methods', async () => {
  assert.deepEqual(await check('export class A {\n  run(): void {}\n}\n'), [
    'A.run: needs a TSDoc block',
  ]);
});

test('takes the summary of a getter as its documentation', async () => {
  const source =
    'export class A {\n  /** The size. */\n  get size(): number {\n    return 1;\n  }\n  get name(): string {\n    return "a";\n  }\n}\n';
  assert.deepEqual(await check(source), ['A.name: needs a TSDoc block']);
});

test('passes a complete block and skips test files', async () => {
  const source =
    '/**\n * Doubles.\n *\n * @param n - A number.\n * @returns Twice n.\n */\nexport function double(n: number) {\n  return n * 2;\n}\n';
  assert.deepEqual(await check(source), []);
  const findings = await runRule(rule, {
    files: { 'src/a.test.ts': 'function a() {}\n' },
  });
  assert.deepEqual(findings, []);
});
