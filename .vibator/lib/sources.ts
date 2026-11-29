// The file sets the project rules read.

/** Test files and declaration files, which the code rules skip. */
const TESTS = ['!**/*.test.*', '!**/*.d.ts'];

/** The TypeScript that carries TSDoc: the toolkit and these rules. */
export const SOURCES = ['src/**/*.{ts,tsx}', '.vibator/**/*.ts', ...TESTS];

/** The project's Markdown. */
export const MARKDOWN = ['**/*.md'];
