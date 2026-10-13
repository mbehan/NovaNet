# NovaNet Project Status

## Overview

NovaNet is a configurable static blog and short-post feed. Its goal is to offer the quick posting experience associated with social media while publishing to a website the user owns, without an algorithm, platform lock-in, database, or application server.

The current release is **0.3.0**, preserved by its annotated `v0.3.0` tag, with a self-contained deployable `site/` and separate demos. Previous releases remain available as `v0.2.0` and `v0.1.0`. `site/VERSION` and the client application specification share the version. Release changes and migration notes belong in [CHANGELOG.md](CHANGELOG.md); tags preserve each release's implementation and specification together.

The intended beginner workflow is to fork the repository, configure it, publish the completed `site/` contents through a static host or external tooling, and post through the companion iOS app. Advanced users can edit `posts.json` directly, build other posting tools, or customise the HTML, CSS, and JavaScript while retaining the post-data contract.

## Repository Direction

The NovaNet repository's `main` branch is the product and the source of truth for all shared development. It was seeded from the former `generic` branch of the mbehan.com repository.

The mbehan.com deployment now follows NovaNet v0.2.0. Its new `main` descends from the release, with personal files in `site/`; the old remote history is preserved as `legacy-before-novanet-v0.2.0` and in a local Git bundle. The existing GitHub repository is not automatically a GitHub-listed fork, so it takes updates through its `upstream` remote. Shared implementation work belongs in NovaNet first.

Historical branches in the mbehan.com repository (retained for reference, not the current implementation):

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
- A complete deployable `site/` with shared code, version, icons, a standard page shell, initial config, empty posts/feeds, and profile/favicon assets. Forks personalise and publish that folder directly; no starter copying or path edits are needed. Initial personal files are kept fixed upstream after release to preserve fork updates. Demos remain outside deployment and use the shared code in `site/`; the alternate demonstrates a light Space Grotesk design with small corner radii.
- Vendored OpenMoji SVGs for post, interface, and inline emoji, with CC BY-SA attribution in the rendered footer.
- Untitled RSS and JSON Feed entries generated from `posts.json`.
- A standard-library Python updater defaulting to `site/`, with `--site-dir` for other folders. Demo output is refreshed and reviewed locally. Hosting setup and publishing, including GitHub Pages integration, belong to external tooling or the chosen host; NovaNet supplies no GitHub Actions workflows.
- A concise README centred on the intended companion iOS app workflow, configuration, and updates. Optional file setup, JSON editing, local previewing, and script use live in `MANUAL_EDITING.md`; app setup and posting instructions remain future work.
- A versioned client application specification covering all six content-block types, post creation/editing/deletion, threads, configuration editing, external enrichment, and complete static-file preparation. Clients take over managed HTML metadata and feed generation, assuming no Action and the future removal of `update-site.py`. Operations finish when files are ready to preview or publish; authentication and publishing integrations are outside scope. It defines a default thread-deletion policy and permits explicit alternatives.

The NovaNet demos share nine generic posts covering all six content-block types, with friendly copy explaining pinned posts, galleries, links, GIFs, threads, longer text with a quote, highlighted code, and video. Both designs use the same generated fictional portrait as a profile placeholder, separate from the sample posts. The initial personal site uses "Your name here" and other obvious placeholder text, an empty handle, and a simple SVG silhouette; its config and profile asset are independent of the demos. Demo assets, including unused personal media awaiting a separate audit, live under `demo/assets/site/`. Shared OpenMoji assets live in `site/assets/openmoji/`. There is no formal automated test suite.

The deployment boundary is `site/`. Docs, tools, demos, and retained unused demo media remain outside it. Clients select that website directory (or an exported website root); media paths remain website-relative. The initial personal files are frozen upstream after release, with evolving examples kept under `demo/`. The starter-copy setup has been removed before the 0.2.0 release. A static welcome `index.html` remains at the repository root as a friendly fallback, linking to the real site, both demos, and current setup guidance; it is not part of the normal website deployment.

The folder layout passed ad hoc checks for JSON, Python/JavaScript syntax, HTML/documentation links, local media, personal metadata generation, and repeatable output. All 4,354 tracked media/icon files and the shared renderer/stylesheet retained their contents. Nine desktop/mobile Chrome views covered the empty site at a subpath and as an isolated deployment, both demos, threaded detail, and code highlighting/wrapping. A first-post/detail check passed, and the isolated server returned 404 for repository guides, scripts, and demos. A temporary Git merge preserved customised HTML, config, posts, feeds, profile assets, extra personal media, and ancestry while adopting shared code/version changes. The 0.2.0 workflow YAML and shell syntax passed locally; its Pages workflow had not been executed on GitHub before release. There is no in-repository test suite.

The root welcome page passed Chrome checks at 1365, 768, 390, and 320px with JavaScript disabled, including local links, no horizontal overflow, and keyboard focus/navigation to the actual site.

The highlighted sample is a generic JavaScript greeting post with inline syntax tokens and a long line for trying the wrap control. Chrome checks passed for highlighted feed/detail views, the alternate design, mobile code scrolling, multiple languages/snippets, plain-code fallback, literal HTML escaping, and preview suppression. Ad hoc checks exercised all nine token types and verified matching browser/feed behaviour for valid, malformed, and stale tokens.

Snippet text now defaults to `0.85rem`, adjustable through `theme.fontSizes.code`. Chrome checks passed for overflow-only wrap controls, responsive resizing, independent snippets, preserved source/highlighting, keyboard activation, configurable labels, and feed/thread controls that do not navigate the post. Wrapped snippets retain the toggle so readers can restore horizontal scrolling.

Chrome smoke checks passed for default and alternate-design feed/detail views, reply click and keyboard navigation, related colours, hidden emoji/handles, filtering, grouped pagination, pinned replies, media, and mobile layouts. Ad hoc checks confirmed browser/feed agreement for missing and cyclic parent relationships, escaped related links, and regenerated feed output. Detail cards use the same styling as feed cards, with keyboard focus indicators and an accessible current-post marker.

The source cleanup was checked against the previous renderer with ad hoc comparisons of mixed content, previews, tokens, emoji, pinning, threading, filtering, pagination, and details. Twenty desktop/mobile browser views retained their text, links, card sizes, controls, and site styles. Page metadata and both generated feeds stayed byte-for-byte identical, and browser checks passed for the shared mouse/keyboard navigation path.

NovaNet 0.3.0 removes the supplied GitHub Actions workflows and documents release branches with optional feature branches. The desktop sidebar now fits the profile photo; mobile profiles keep the photo beside top-aligned text. Profile headings are capped at `2.2rem`, with single-word identities fitted to one line. Configured feed links appear as footer text links, and filtered counts use “post” or “posts”. No HTML or data migration or feed regeneration is required; owners using the removed Pages workflow need their own publishing integration.

Release checks covered version alignment, all seven JSON files, local media and documentation references, HTML mounts, Python/JavaScript syntax, unchanged demo output after regeneration, and frozen initial personal files. A real Git merge into an isolated personalised descendant preserved 81 personal files byte-for-byte, including custom HTML and an owner hosting workflow. Nine combined Chrome checks covered both demos, filtering, thread details, and the personalised site's desktop/mobile feed, pagination, code detail, and subpath hosting; there were no runtime exceptions or horizontal overflow. Serving only the website returned 404 for repository docs, scripts, and demos. These were ad hoc checks, not an in-repository automated suite.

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

### Configuration And Demo Designs

Site identity, profile content, feature switches, labels, and most design tokens live in `config.json`. CSS custom properties allow runtime configuration without generating the stylesheet. A second demo shows a substantially different theme against the same posts and renderer. Personal sites use one config; optional previews of proposed settings belong in client applications, keeping unsaved changes outside the completed site files.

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
- The demo-maintenance and GitHub Pages publishing Actions supplied in 0.2.0. Demo output is now maintained locally; hosting integrations belong to external tooling or the chosen host.
- Automatic link-preview fetching, video-poster generation, photo metadata stripping, and OpenMoji downloading.
- Automatic Swift syntax-highlight generation.
- Cache-busting asset stamps.
- Multiple legacy post schemas.

## Known Issues And Technical Debt

- App setup, GitHub authentication, and posting instructions still need to be documented.
- `posts.json` must be kept in intended display order. Runtime code promotes pinned posts for presentation but otherwise relies on source order rather than sorting by date.
- The initial site and demo configs use placeholder URLs; every deployment must set its public URL before generating canonical feed URLs.
- The demo contains substantial retained personal media no longer referenced by its sample data; the move did not prune it.
- There is no top-level NovaNet licence file. OpenMoji's CC BY-SA attribution is present, but the licence for NovaNet itself remains undecided.
- There is no automated browser test suite or local schema validator. Moving validation to external posting tools was intentional, but malformed hand-edited JSON is still a risk.

## Outstanding Work

### Product Convergence

The mbehan.com migration is complete and deployed through Cloudflare Pages with `site` as the output directory and no build command. The 65 published posts and config matched the old checkout; one additional remote Markdown/photo post was imported, giving 66 posts. Existing IDs, source order, text, threads, and personal asset URLs were preserved. All 53 highlighted snippets now carry exact-source tokens; 28 Objective-C language values were corrected, and the single custom YouTube icon became 🔗. Legacy generated snippet/icon files and the root Markdown import path are no longer used. The old app must adopt the client file contract before it can post to this deployment.

Local checks covered all post/media contracts and unchanged shared release files. Chrome checks passed for desktop/mobile feeds, pagination, threads, syntax highlighting/wrapping, filters, and video. The live HTML, config, posts, renderer, stylesheet, VERSION, and both feeds matched the validated migration byte-for-byte; live highlighted detail also passed. Deployment-specific instructions and migration details live in mbehan.com's `SITE_NOTES.md`.

### Updates For NovaNet-Powered Sites

- The preferred workflow is documented in [UPDATING.md](UPDATING.md): fork, personalise `site/`, and use Sync fork for completed releases on `main`. Tagged local merges remain available. Clients and static hosting do not require Git.
- Site-owned HTML keeps metadata and customisations out of upstream merges. Required shell-contract changes need breaking releases and explicit migration instructions. There are no existing NovaNet consumers requiring a 0.1.0 migration; the 0.2.0 layout is the starting point for initial adoption.
- NovaNet v0.2.0 is tagged and published. mbehan.com has been recreated from that release with its personal data; retain its ancestry and archive when taking future updates.

### Documentation And Generated Output

- Add the companion iOS app setup, authentication, and posting workflow when those details are ready.
- Review and implement the file-editing requirements in [CLIENT_APPLICATION_SPEC.md](CLIENT_APPLICATION_SPEC.md), choosing file access/export, metadata/feed generation, highlighter/language set, media preparation, and preview. Clients must prepare all static output without the updater; remove that helper once replacement client generation is available and validated. The specification is written; client implementation and any app-specific authentication/publishing documentation remain separate work.

### Deferred TODOs

- Audit and prune personal media that is unused by the NovaNet samples.
- Choose and add an explicit licence for NovaNet before treating the public template as fully packaged for reuse.
- Consider lightweight, dependency-free schema checks and automated browser coverage if they can be added without undermining the beginner-friendly workflow.

## Unresolved Questions

- How should external clients present required migration or regeneration steps after an upstream sync, without treating a changed VERSION as proof that a migration is complete?
