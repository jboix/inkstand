# Security Policy

## Supported Versions

The latest release of inkstand gets security updates. Older releases do not.

## Reporting a Vulnerability

Do not open a GitHub issue for a security problem.
[Report a vulnerability](https://github.com/jboix/inkstand/security/advisories/new) privately on
GitHub instead. The maintainer answers as soon as possible.

Include the output of `npm ls inkstand ink react`, the Node version, the part involved, and
the steps that reproduce the problem.

There are no bounties. If you want, the release notes credit you for the report.

## Scope

inkstand hands text to two host programs. `copyToClipboard` runs the platform clipboard tool,
or writes an OSC 52 sequence to the terminal. `editText` writes a file in the system temporary
directory and runs the editor named in `VISUAL` or `EDITOR`. Reports about these handovers, the
terminal sequences inkstand writes, or the published package are in scope.
