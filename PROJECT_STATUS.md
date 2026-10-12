# NovaNet Project Status

## Overview

NovaNet is a configurable static blog and short-post feed. Its goal is to offer the quick posting experience associated with social media while publishing to a website the user owns, without an algorithm, platform lock-in, database, or application server.

The first versioned release is **0.1.0**, identified by `VERSION` and the annotated `v0.1.0` tag. The client application specification shares that release version. Release changes and migration notes belong in [CHANGELOG.md](CHANGELOG.md); tags preserve each release's implementation and specification together.

The intended beginner workflow is to fork the repository, configure it, publish it with GitHub Pages, and post through the companion iOS app. Advanced users can edit `posts.json` directly, build other posting tools, or customise the HTML, CSS, and JavaScript while retaining the post-data contract.

## Repository Direction

The NovaNet repository's `main` branch is the product and the source of truth for all shared development. It was seeded from the former `generic` branch of the mbehan.com repository.

The older mbehan.com repository still contains the personal deployment. It has personal config, 65 posts, personal media, legacy Swift-highlight data, named OpenMoji compatibility, and threaded-post support. This is a transitional arrangement: mbehan.com should become only a deployment of NovaNet with its own config, posts, and assets. Shared implementation work should not continue there.

Historical branches in the mbehan.com repository:

- `personal-generic-syntax` is an intermediate migration of personal content onto the generic architecture.
- `cms` is an abandoned version of the old local authoring system and is not an active product direction.

## Current NovaNet Implementation

NovaNet currently provides:

- A responsive profile and post-feed layout using plain HTML, CSS, and vanilla JavaScript.
- Feed and individual post views with previous/next navigation and return-page preservation.
- Threaded posts using `parentId`, grouped feed/detail cards, related reply colours, keyboard navigation, and related-post links in feeds.
- One canonical content-array post format in `posts.json`.
- Paragraph, quote, code, image, video, and enriched link blocks.
- Safe display of externally prepared syntax tokens in code blocks, with escaped plain-code fallback and matching feed markup.
- Compact, configurable snippet text and an accessible wrap toggle shown only when unwrapped code would overflow.
- Lightweight inline Markdown for links, emphasis, and inline code, with escaped output and restricted link protocols.
- Pinned posts, 20-post pagination, emoji filtering, configurable feed previews, and empty/error states.
- Stable per-session post colours, avoidance of consecutive duplicate colours in the main feed, and configurable hover effects.
- Multi-image feed galleries, full detail media, video posters/playback, and link-preview cards.
- Configuration of site/profile data, assets, feature flags, interface labels, fonts, colours, type sizes, shadows, and radii.
- A sandbox page that applies `config_sandbox.json` to the real renderer and sample posts.
- Vendored OpenMoji SVGs for post, interface, and inline emoji, with CC BY-SA attribution in the rendered footer.
- Untitled RSS and JSON Feed entries generated from `posts.json`.
- A standard-library Python updater and a GitHub Action that keeps static metadata and feeds in sync.
- README guidance for configuration, JSON editing, post order, inline Markdown, feed previews, and local previewing, with section comments to help readers navigate the source.
- A versioned client application specification covering all six content-block types, post creation/editing/deletion, threads, configuration editing, external enrichment, and complete static-file preparation. Clients take over managed HTML metadata and feed generation, assuming no Action and the future removal of `update-site.py`. Operations finish when files are ready to preview or publish; authentication and publishing integrations are outside scope. It defines a default thread-deletion policy and permits explicit alternatives.

The NovaNet sample currently has nine posts, including a short sample thread, a separate longer text post, and a highlighted code snippet. Its JSON parses, the updater parses as Python, and all local media referenced by those posts exists. There is no formal automated test suite.

The highlighted sample is a generic JavaScript greeting post with inline syntax tokens and a long line for trying the wrap control. Chrome checks passed for highlighted feed/detail views, the sandbox, mobile code scrolling, multiple languages/snippets, plain-code fallback, literal HTML escaping, and preview suppression. Ad hoc checks exercised all nine token types and verified matching browser/feed behaviour for valid, malformed, and stale tokens.

Snippet text now defaults to `0.85rem`, adjustable through `theme.fontSizes.code`. Chrome checks passed for overflow-only wrap controls, responsive resizing, independent snippets, preserved source/highlighting, keyboard activation, configurable labels, and feed/thread controls that do not navigate the post. Wrapped snippets retain the toggle so readers can restore horizontal scrolling.

Chrome smoke checks passed for main and sandbox feed/detail views, reply click and keyboard navigation, related colours, hidden emoji/handles, filtering, grouped pagination, pinned replies, media, and mobile layouts. Ad hoc checks confirmed browser/feed agreement for missing and cyclic parent relationships, escaped related links, and regenerated feed output. Detail cards use the same styling as feed cards, with keyboard focus indicators and an accessible current-post marker.

The source cleanup was checked against the previous renderer with ad hoc comparisons of mixed content, previews, tokens, emoji, pinning, threading, filtering, pagination, and details. Twenty desktop/mobile browser views retained their text, links, card sizes, controls, and site styles. Page metadata and both generated feeds stayed byte-for-byte identical, and browser checks passed for the shared mouse/keyboard navigation path.

## Important Historical Decisions

### Static And Dependency-Light

The first personal version accumulated Node scripts, Swift tooling, a local post editor, file-import directories, a Cloudflare build pipeline, media processing, link fetching, and asset stamping. These made authoring capable but made the starter difficult for non-developers to understand and deploy.

NovaNet deliberately removed that machinery. The hosted product is static, the only in-repository maintenance script uses Python's standard library, and deployment does not require npm or a build output directory.

### External Posting Tools

Post creation, schema validation, media preparation, link-preview fetching, video-poster generation, and syntax token generation belong in the companion app or another external tool. NovaNet consumes the resulting `posts.json` and committed assets. It does not care how valid post data was produced.

Code blocks may carry optional `tokens` alongside the plain `code`. NovaNet validates that their text reproduces the source exactly, escapes it, and applies an allowlist of syntax colour classes. Invalid or stale highlighting falls back to plain code. Tokens live directly in each code block, work independently of language, and are also rendered in feeds; the old generated Swift snippet lookup is not part of the NovaNet contract.

### One JSON Post Format

Earlier versions supported several overlapping post shapes. They were consolidated into one `content` array because mixed text and media had become difficult to author, preview, validate, and feed consistently. `posts.js` was then changed to pure `posts.json` so standard JSON tooling and external apps could work with it directly.

### Data-Driven Previews

Link titles, descriptions, site names, and images live directly in link blocks. Video posters live directly in video blocks. This avoids browser-side metadata fetching and removes generated preview manifests from NovaNet.

Posts may use `previewImages` (`none`, `first`, or `all`) and `previewCode` (`none`) to override feed-preview behavior for longer mixed-content posts.

### Configuration And Sandbox

Site identity, profile content, feature switches, labels, and most design tokens were moved to `config.json`. CSS custom properties allow runtime configuration without generating the stylesheet. The separate sandbox config exists so a substantially different theme can be exercised against the same renderer before replacing the main config.

### OpenMoji

NovaNet vendors all standard OpenMoji SVGs instead of requiring an import step when posts introduce new emoji. This increases repository size but makes posting and static deployment predictable. Custom named OpenMoji support was removed from NovaNet, though it remains in the older personal deployment for imported content.

### Feeds Without Invented Titles

Posts do not inherently have titles, so RSS and JSON Feed entries do not invent handle/date titles. Author metadata is used where the formats support it. Feed content is generated from the same content blocks used by the browser.

### No Asset Stamping

Query-string asset stamping was removed after confirming that post/config fetches can bypass cache and ordinary hosting/browser behavior is sufficient for static CSS and JavaScript updates. Do not restore stamping as part of routine publishing.

## Superseded Work

The following existed in earlier versions and should not be treated as unfinished NovaNet features:

- The local post-editor web interface.
- Plain-text/Markdown draft import directories and remote build-time insertion.
- Local-to-remote post synchronisation scripts.
- Cloudflare `dist` builds and deployment-specific redirects.
- npm command wrappers and Node-based publishing pipelines.
- Automatic link-preview fetching, video-poster generation, photo metadata stripping, and OpenMoji downloading.
- Automatic Swift syntax-highlight generation.
- Cache-busting asset stamps.
- Multiple legacy post schemas.

## Known Issues And Technical Debt

- App setup, GitHub authentication, and posting instructions still need to be documented.
- `posts.json` must be kept in intended display order. Runtime code promotes pinned posts for presentation but otherwise relies on source order rather than sorting by date.
- The starter config uses `https://mbehan.com`; every deployment must replace it before generating canonical feed URLs.
- The repository contains substantial personal post media that is no longer referenced by its sample data.
- There is no top-level NovaNet licence file. OpenMoji's CC BY-SA attribution is present, but the licence for NovaNet itself remains undecided.
- There is no automated browser test suite or local schema validator. Moving validation to external posting tools was intentional, but malformed hand-edited JSON is still a risk.
- GitHub Pages is the documented beginner path, while the current personal deployment historically used Cloudflare Pages. Deployment-specific behavior should not leak back into the NovaNet core.

## Outstanding Work

### Product Convergence

- Convert any retained mbehan.com Swift highlighting to code-block tokens during deployment convergence, or keep its snippets as plain code.
- After shared features converge, reduce mbehan.com to deployment data and assets over the NovaNet implementation. Avoid further shared feature work in the mbehan.com repository.

### Updates For NovaNet-Powered Sites

- Work out and document an approachable way for people running their own NovaNet websites to adopt shared updates when they choose, while retaining their configuration, posts, assets, and customisations.
- Use the release version, tags, and changelog to help site owners review available updates and handle any config or post-data changes. Work out the remaining update workflow in a way that fits static hosting and the beginner deployment path.

### Documentation And Generated Output

- Consider whether to remove `config_sandbox.json` and `sandbox.html` once clients can preview potential configuration edits using the shared renderer without changing the saved production config. Evaluate whether client previews also cover the sandbox's role in checking shared configuration behaviour.
- Add the companion iOS app setup, authentication, and posting workflow when those details are ready.
- Review and implement the file-editing requirements in [CLIENT_APPLICATION_SPEC.md](CLIENT_APPLICATION_SPEC.md), choosing file access/export, metadata/feed generation, highlighter/language set, media preparation, and preview. Clients must prepare all static output without the Action or updater; remove those existing maintenance tools once replacement client generation is available and validated. The specification is written; client implementation and any app-specific authentication/publishing documentation remain separate work.

### Deferred TODOs

- Audit and prune personal media that is unused by the NovaNet samples.
- Choose and add an explicit licence for NovaNet before treating the public template as fully packaged for reuse.
- Consider lightweight, dependency-free schema checks and automated browser coverage if they can be added without undermining the beginner-friendly workflow.

## Unresolved Questions

- How should independently maintained NovaNet websites incorporate shared updates without overwriting their own configuration, posts, assets, or customisations?
- How should site owners discover available releases and apply their documented migration steps while preserving customisations?
