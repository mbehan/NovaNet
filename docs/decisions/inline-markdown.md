# Basic inline Markdown

Accepted for NovaNet 0.4.0, 15 October 2026. NovaNet 1.0 adds double and triple asterisks for bold and bold italic, and a separate paragraph syntax for headings and lists.

## Requirements

People can add emphasis, inline links, and short inline code to text posts. The
same formatting applies to quotes and profile bios. Original source remains
editable in JSON, and the website and generated feeds agree on its meaning.
Implementation and deployment should stay simple and dependency-free.

## Decision

Use a small NovaNet grammar with `*emphasis*`, `[label](destination)`, and
single-backtick code. Formatting is flat and confined to one line. Link labels
are plain text; emphasis cannot contain another formatting construct. Underscores,
bold, repeated backtick delimiters, and block Markdown are unsupported. Complete
unsupported or invalid expressions remain literal, rather than partially
formatting their contents. Escapes allow formatting punctuation to appear as text.

Use a left-to-right scanner that consumes complete expressions before rendering.
Keep HTML escaping, the link protocol allowlist, and literal code content.
Browser-only emoji substitution remains a separate display feature. Balanced
parentheses in link destinations are handled by a small depth counter, without
introducing nested formatting.

[The client specification](../../CLIENT_APPLICATION_SPEC.md#41-paragraphs-and-quotes)
defines the exact grammar. [Shared fixtures](../../fixtures/inline-markdown.json)
are the conformance examples for independent implementations.

## Alternatives

CommonMark libraries provide richer, well-specified parsing, but their feature
controls differ across platforms. Restricting them to this small format would
still need adapters and add dependencies to the browser and manual tooling.
Implementing CommonMark's full delimiter algorithm ourselves would make the
grammar more complicated than these requirements justify.

Patching the old parser would retain recursive formatting and accidental delimiter
outcomes. NovaNet instead replaces that grammar and describes the supported
syntax as NovaNet inline Markdown, without claiming CommonMark compatibility.

## Consequences

The browser, feed helper, and clients implement the same short contract without
third-party parsers. Shared fixtures cover escaping, malformed expressions,
unsupported nesting, Unicode, and safe links. Clients preserve literal source.

This is a pre-1.0 contract change, so it receives a minor release. The JSON shape
and HTML shell stay the same; existing text can display differently. Owners
review formatting and regenerate both feeds when adopting the release. No legacy
grammar is maintained in this implementation. Any future formatting addition
starts from a concrete requirement and updated conformance examples.
