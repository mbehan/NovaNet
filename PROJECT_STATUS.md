# NovaNet Project Status

## Overview

NovaNet is a configurable static blog and short-post feed. Its goal is to offer the quick posting experience associated with social media while publishing to a website the user owns, without an algorithm, platform lock-in, database, or application server.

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
- One canonical content-array post format in `posts.json`.
- Paragraph, quote, code, image, video, and enriched link blocks.
- Lightweight inline Markdown for links, emphasis, and inline code, with escaped output and restricted link protocols.
- Pinned posts, 20-post pagination, emoji filtering, configurable feed previews, and empty/error states.
- Stable per-session post colours, avoidance of consecutive duplicate colours in the main feed, and configurable hover effects.
- Multi-image feed galleries, full detail media, video posters/playback, and link-preview cards.
- Configuration of site/profile data, assets, feature flags, interface labels, fonts, colours, type sizes, shadows, and radii.
- A sandbox page that applies `config_sandbox.json` to the real renderer and sample posts.
- Vendored OpenMoji SVGs for post, interface, and inline emoji, with CC BY-SA attribution in the rendered footer.
- Untitled RSS and JSON Feed entries generated from `posts.json`.
- A standard-library Python updater and a GitHub Action that keeps static metadata and feeds in sync.

The NovaNet sample currently has six posts. Its JSON parses, the updater parses as Python, and all local media referenced by those posts exists. There is no formal automated test suite.

## Important Historical Decisions

### Static And Dependency-Light

The first personal version accumulated Node scripts, Swift tooling, a local post editor, file-import directories, a Cloudflare build pipeline, media processing, link fetching, and asset stamping. These made authoring capable but made the starter difficult for non-developers to understand and deploy.

NovaNet deliberately removed that machinery. The hosted product is static, the only in-repository maintenance script uses Python's standard library, and deployment does not require npm or a build output directory.

### External Posting Tools

Post creation, schema validation, media preparation, link-preview fetching, and video-poster generation belong in the companion app or another external tool. NovaNet consumes the resulting `posts.json` and committed assets. It does not care how valid post data was produced.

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

- The committed RSS and JSON feeds are slightly stale relative to current sample-post wording. Run the updater and commit the resulting feed changes.
- The README ends with a duplicated `# NovaNet` heading and image.
- The README does not yet document the supported `previewImages` and `previewCode` overrides.
- App setup, GitHub authentication, and posting instructions remain an explicit README TODO.
- `posts.json` must be kept in intended display order. Runtime code promotes pinned posts for presentation but otherwise relies on source order rather than sorting by date.
- The starter config uses `https://mbehan.com`; every deployment must replace it before generating canonical feed URLs.
- The repository contains substantial personal post media that is no longer referenced by its sample data.
- There is no top-level NovaNet licence file. OpenMoji's CC BY-SA attribution is present, but the licence for NovaNet itself remains undecided.
- There is no automated browser test suite or local schema validator. Moving validation to external posting tools was intentional, but malformed hand-edited JSON is still a risk.
- GitHub Pages is the documented beginner path, while the current personal deployment historically used Cloudflare Pages. Deployment-specific behavior should not leak back into the NovaNet core.

## Outstanding Work

### Product Convergence

- Port threaded posts from the mbehan.com implementation to NovaNet, including `parentId`, grouped feed/detail rendering, related colours, child-card interaction/accessibility, styles, and related-post links in RSS/JSON Feed.
- Validate the threading implementation against NovaNet feature combinations such as hidden post emoji/handles, filtering, pagination, pinned posts, and the sandbox theme.
- After shared features converge, reduce mbehan.com to deployment data and assets over the NovaNet implementation. Avoid further shared feature work in the mbehan.com repository.

### Documentation And Generated Output

- Regenerate the currently stale feeds.
- Remove the duplicated README ending.
- Document feed-preview override fields.
- Add the companion iOS app setup, authentication, and posting workflow when those details are ready.

### Deferred TODOs

- Audit and prune personal media that is unused by the NovaNet samples.
- Choose and add an explicit licence for NovaNet before treating the public template as fully packaged for reuse.
- Consider lightweight, dependency-free schema checks and automated browser coverage if they can be added without undermining the beginner-friendly workflow.

## Unresolved Questions

- Which NovaNet version or release point should the personal deployment track once branch convergence is complete?
- Should Swift syntax highlighting remain a personal-content compatibility layer, move to external pre-rendering, or be omitted when the deployment is separated?
- How should the mbehan.com repository consume or overlay deployment-specific config, posts, and assets on future NovaNet releases?
