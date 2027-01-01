# NovaNet Project Status

## Overview

NovaNet is a configurable static blog and short-post feed. Its goal is to offer the quick posting experience associated with social media while publishing to a website the user owns, without an algorithm, platform lock-in, database, or application server.

The current release is **1.0.0**, tagged `v1.0.0` in both repositories, with a self-contained deployable `site/` and separate demos. Previous releases remain available as `v0.9.0`, `v0.8.0`, `v0.7.0`, `v0.6.0`, `v0.5.2`, `v0.5.1`, `v0.5.0`, `v0.4.5`, `v0.4.4`, `v0.4.3`, `v0.4.2`, `v0.4.1`, `v0.4.0`, `v0.3.2`, `v0.3.1`, `v0.3.0`, `v0.2.0`, and `v0.1.0`. `site/VERSION` and the client application specification share the version. Release changes and migration notes belong in [CHANGELOG.md](CHANGELOG.md); tags preserve each release's implementation and specification together.

The standard beginner workflow is to open [novanet-template](https://github.com/mbehan/novanet-template), choose **Use this template → Create a new repository**, configure its root-level website, publish the completed files through a static host or external tooling, and post through a compatible authoring client. The new repository has independent history and uses copy-based updates. Forking or cloning the main NovaNet product repository is an advanced/developer option. Downloading template files or copying a product release's `site/` folder remains supported for manual setup. Advanced users can edit `posts.json` directly, build other posting tools, or customise the HTML, CSS, and JavaScript while retaining the post-data contract.

## Release 1.0.0

NovaNet 1.0.0 adds shared settings for colours, text size, corners and shadows, pages, emoji categories, switches that hide the profile and its navigation, a choice of blocks for each post's feed card, and block-level Markdown in post text. No HTML change or data migration is required. [CHANGELOG.md](CHANGELOG.md) lists the changes and optional steps.

Release checks used fictional sites upgraded from 0.9.0: a product fork, an existing template fork, an independent template-created repository, a copied website, and a fork that kept the starter theme. The upgrades left personal files unchanged, except that the merge replaced the unchanged starter theme in the last fork. Both forks with a customised theme had a merge conflict in `config.json`, resolved by keeping the owner's file. Running the new helper changed only `posts-first-page.json`, with repeatable results. Chrome views of the feed, a thread, a gallery and a missing page at desktop or phone widths showed the same fonts, colours, corners and shadows as before, with no script errors or horizontal overflow. Checks also covered a new site, a site under a subpath with a page, both demos, and the shared Markdown examples in the website and helper. The configuration checker reports 157 settings, 32 text sizes, 11 corners and shadows, 12 palettes and 54 base labels in agreement.

## Release 0.8.0

NovaNet 0.8.0 adds optional plain-text image/video captions, context-dependent feed/detail rendering, generated feed figures, a supporting-text-derived advanced caption size, and client caption-editing requirements. Existing personal files remain unchanged. The template exports the matching tagged website with an annotated `v0.8.0` tag; product-only documentation and tools remain outside the template.

Ad hoc caption checks passed: 154 browser-renderer markup comparisons and 78 feed-block comparisons against 0.7.0; blank/invalid caption fallback, escaping, line breaks, long unbroken captions and posterless video; gallery/mixed-content suppression and detail captions; caption size inheritance, override, invalid-value fallback and reset. Desktop/phone layouts across both demos retain usable media links/controls without horizontal overflow. The configuration checker reports 143 settings and 32 text sizes; JS/Python syntax, JSON/XML, local demo media, repeatable demo output and frozen personal-file checks pass. These checks do not constitute an in-repository automated test suite. Release upgrade validation also passed for fictional product and template forks, an independent template-created repository, and a copied website: all 12 personalised files were preserved before output preparation, applicable histories were retained, and caption regeneration changed only feeds with repeatable results. Sixteen desktop/phone browser views verified upgraded feed/detail layouts, custom HTML, caption size overrides, escaping, media controls and no horizontal overflow. Isolated HTTP checks verified website roots exclude product documentation and tools.

## Release 0.7.0

NovaNet 0.7.0 includes the **Buttons and badges** editor wording recommendation. The product-only `docs/configuration-reference.json` documents 142 settings, with labels, descriptions, JSON types, editor formats, exact omitted-key defaults, starter values, automatic size relationships, optional plural categories and reset semantics. The format guide specifies exact-tag/version matching, offline bundling, unsupported-reference handling and preservation of absent keys. Clients supporting config editing must show meaningful defaults and affected elements for partial configs. The reference is not shipped or required on personal websites.

All fixed fallbacks now match the starter, including site/profile placeholders, the empty handle, profile/favicon assets, Source Sans font settings, heading expressions and full ten-colour palette. The standalone output helper applies the same omitted-key rules in memory while preserving deliberate empty values and canonical input. The starter exposes all 48 base labels; automatic advanced sizes and optional extra plural categories remain absent. Partial-config migration and affected-output regeneration rules are documented. Consumer adoption remains a separate operation. The matching template release contains the tagged website files; the reference remains in product documentation.

Validation passed: the development consistency checker covers reference versions/coverage, fixed JS/CSS/helper defaults, all 31 text-size bindings, 48 base-label defaults/placeholders, optional plural rules and starter values. Fourteen desktop/phone views with 24 fictional posts have byte-identical screenshots and equal metrics across the 0.6.0 fully configured starter, the 0.7.0 starter and the 0.7.0 empty config. Browser checks also cover all 20 automatic size rules with customised parents, explicit overrides/reset, unknown-size retention and plural fallback. Output checks confirm missing settings produce the same managed HTML/feeds as the starter, while explicit starter/demo output, empty choices, custom author/URL/labels and unknown fields are retained; the helper works standalone. Four fictional product/template fork, independent-template and copied-site upgrades each preserved 15 personal files byte-for-byte, including deliberately omitted labels, posts/media/custom HTML/feeds and host files, with expected ancestry and HTTP deployment boundaries. Sixteen further desktop/phone browser views of those upgraded fixtures passed feed/detail, custom-size/label, unknown-key, attribution and overflow checks. Starter HTML/posts/feeds and demo generated output are unchanged; JSON, JS/Python syntax and documentation-path checks passed. Validation artifacts stay outside the product repository. The release uses matching annotated `v0.7.0` tags in the product and template repositories.

## Release 0.6.0

NovaNet 0.6.0 provides eleven primary text sizes plus optional advanced overrides, explicit primary/advanced client editing requirements, an independent gallery-count size and removal of unused feed-heading styling. The starter config is deliberately migrated for the new contract. Both demos retain their sizes through the new model. Migration instructions preserve personal values, unknown fields and the changed meaning of `postBody`. No new HTML mounts or post-data changes are required; customised generated-output labels follow the regeneration rules below. The implementation/specification version is 0.6.0. Fourteen paired Chrome views of the unchanged 0.5.2 template and migrated candidate, using the same 24 fictional posts, have byte-identical PNGs and identical computed font sizes/element rectangles (548 measurements per version). Browser checks passed for all 11 primary sizes and 20 advanced overrides, automatic proportions/reset, valid CSS expressions and invalid-size fallback, independent gallery counts, filtering/empty/missing states and code wrapping. Four fictional 0.5.2 upgrades (product/template forks, independent template-created site and copied website) each preserved 14 personal files byte-for-byte, retained unknown configuration and ordered posts, applied the required text-size migration and passed HTTP/deployment-boundary checks. Merge fixtures retain both histories; the template-created fixture remains independent. JSON/XML, JS syntax, CSS bindings/defaults and demo regeneration checks passed. Browser smoke checks of both actual demos and the standalone screenshot review page also passed. The visual review artifact is kept outside the product repository.

The same release also adds the remaining configurable labels: safe whole-phrase templates, locale plural variants, separate page/post navigation, generated feed/head wording, fixed OpenMoji attribution and configurable mount accessibility names. It removes unused `threadReply` and fixes wrap-control accessible-name state. Browser checks passed for custom visible/accessibility labels, all six plural categories, calendar-day/absolute dates, one-pass template substitution/escaping, invalid/empty fallbacks and synchronised wrap-button names. The full OpenMoji attribution ignores config overrides and stays fixed. Python checks verified matching JS/helper defaults, byte-identical default RSS/JSON output and safe custom summaries, video fallback text and discovery titles while preserving source config/body markup. Four combined upgrade fixtures preserved customised page navigation, explicit page-label overrides, shell accessibility wording and unknown label fields, as well as the previously checked personal files and histories. The text-size visual review has been approved.

## Release 0.5.2

The attribution and opening text use the same `0.45rem` introduction gap in short and multi-block detail cards. Separate block-gap variables preserve normal desktop/narrow and root/follow-up spacing below the introduction. A flexible second grid row puts any spare emoji height below the text rather than expanding the attribution row. Emojis remain top-aligned; the patch changes no config, post data, HTML contract or feeds. Eleven Chrome views checked matching introduction gaps, one-line introductions beside tall emojis, full-width continuations, unchanged later-block gaps and no horizontal overflow across desktop/narrow, root/follow-up and OpenMoji/native/hidden-emoji layouts. Four fictional upgrades from 0.5.1 preserved all 15 personal files in each fixture and the expected merge or independent history; HTTP and deployment-boundary checks passed.

## Release 0.5.1

NovaNet 0.5.1 restores top-aligned detail emojis, including thread roots and follow-ups, while retaining full-width content below the introduction. No config, HTML or feed migration is required from 0.5.0. Seven Chrome views verified top alignment for long/short posts and follow-ups, OpenMoji/native/hidden emojis and desktop/narrow layouts; full-width continuations and overflow checks passed. Four v0.5.0 upgrade fixtures (product/template forks, an independent template-created repository and a copied website) preserved all 15 personal files byte-for-byte, retained the expected history, and passed HTTP/deployment-boundary checks. Final review confirmed that website changes are limited to CSS and VERSION, with aligned specification/readme declarations and valid JSON/feeds.

## Release 0.5.0

NovaNet 0.5.0 makes GitHub release pages optional, with the product changelog and template annotated tag carrying release and migration notes. Thread follow-ups now display their own emoji through the normal renderer and filter controls, and the divider before follow-up cards is removed. Ad hoc rendering checks passed across 16 feed/detail, OpenMoji, emoji-visibility, and filtering combinations, including nested follow-ups, absent emojis, and follow-up filter clicks. Multi-block detail cards now give later content the full inner width and centre the emoji vertically beside the opening paragraph alone. Fictional prose, quote, code/link, and long-follow-up previews passed Chrome alignment and overflow checks at 1365px and 500px; emoji centring was verified within 1px for root and follow-up cards. Feed HTML remained byte-identical across eight emoji/filter settings. JavaScript syntax and diff checks passed.

The theme audit replaces duplicate and hidden colour settings with 15 semantic colour roles, an ordered `theme.postBackgrounds` palette and four `theme.shadows` roles. Page/control text is shared; code and media overlays share the inverse pair; post surfaces and secondary treatments derive from the configured roles. Five syntax roles cover all nine token types. [Theme Colours](docs/theme-colours.md) records every derived colour, retained/combined role and 0.4.x migration. The starter and demo configs, managed theme metadata, helper and client requirements are aligned. Clients must support the new model before adopting it; HTML structure and feeds do not require migration.

Theme checks passed for default/CSS fallback alignment, all settings bindings, partial overrides, non-hex reply colours, palette fallbacks and stale session/URL colour rejection. Sixteen fictional Chrome views covered dark/light/custom feed and detail pages at 1365px/500px plus missing, empty-filter and post-load-error states; four further views exercised the actual demo configs. Computed-style checks covered syntax, text/background pairs, tints, shadows, selection and metadata, with no unexpected runtime errors or horizontal overflow. JSON/RSS, JavaScript/Python syntax and local documentation links passed; posts, media, starter feeds and demo feeds are unchanged. These are ad hoc checks, not a permanent test suite.

Release validation also exercised four upgrades from v0.4.5: product and template-fork descendant merges, an independent template-created repository, and a copied website outside Git. Each retained its personal posts, media, pages, host files and feeds; only the explicit theme migration and managed head colour changed. Unknown config fields and palette order survived, and differing merged colour roles were resolved deliberately in the fictional settings. All four completed websites passed HTTP/deployment-boundary checks; merge ancestry and independent history were retained. Version declarations, JSON/RSS, source syntax, documentation targets and unchanged canonical posts/media/feeds passed final review.

## Repository Direction

The NovaNet repository's `main` branch is the product and the source of truth for all shared development. Consumer sites are independent projects and take published updates through copy-based updates; existing forks can continue using Sync fork or tagged merges. Their deployment setup, migration history, and maintenance belong in their own projects. Product release validation uses temporary personalised fixtures built from NovaNet releases and fictional site data, including independent repositories created from template files.

The `novanet-template` distribution receives only the tagged product's `site/` contents at its root, plus `.gitignore` and its existing licence. It starts at `v0.4.2` and future releases receive the same annotated version tags. Publication requires pushing and verifying both repositories’ release branches and tags. GitHub release pages are optional and created only when explicitly requested; changes and migration requirements live in the tagged product changelog and template tag message. [The release procedure](UPDATING.md#synchronising-the-website-template) covers exact export parity, retained template ancestry, migration notes, and publication checks. Existing product forks keep their upstream and `site/` layout; no consumer migration is implied.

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
- A complete deployable `site/` with shared code, version, icons, a standard page shell, initial config, empty posts/feeds, and profile/favicon assets. Owners can create an independent repository from the template's root-level distribution or copy that folder; no path edits are needed. Initial personal files are kept fixed upstream after release to keep shared updates separate from personal edits. Demos remain outside deployment and use the shared code in `site/`; the alternate demonstrates a light Space Grotesk design with small corner radii.
- Vendored OpenMoji SVGs for post, interface, and inline emoji, with CC BY-SA attribution in the rendered footer.
- Untitled RSS and JSON Feed entries generated from `posts.json`.
- A standard-library Python updater defaulting to `site/`, with `--site-dir` for other folders. Demo output is refreshed and reviewed locally. Hosting setup and publishing, including GitHub Pages integration, belong to external tooling or the chosen host; NovaNet supplies no GitHub Actions workflows.
- A concise README centred on the intended companion iOS app workflow, configuration, and updates. Optional file setup, JSON editing, local previewing, and script use live in `MANUAL_EDITING.md`; app setup and posting instructions remain future work.
- A versioned client application specification covering all six content-block types, post creation/editing/deletion, threads, configuration editing, external enrichment, and complete static-file preparation. Clients take over managed HTML metadata and feed generation, assuming no Action and the future removal of `update-site.py`. Operations finish when files are ready to preview or publish; authentication and publishing integrations are outside scope. It defines a default thread-deletion policy and permits explicit alternatives.

The NovaNet demos share nine generic posts covering all six content-block types, with friendly copy explaining pinned posts, galleries, links, GIFs, threads, longer text with a quote, highlighted code, and video. Both designs use the same generated fictional portrait as a profile placeholder, separate from the sample posts. The initial personal site uses "Your name here" and other obvious placeholder text, an empty handle, and a JPG silhouette; its config and profile asset are independent of the demos. Demo assets, including unused personal media awaiting a separate audit, live under `demo/assets/site/`. Shared OpenMoji assets live in `site/assets/openmoji/`. There is no formal automated test suite.

The deployment boundary is `site/`. Docs, tools, demos, and retained unused demo media remain outside it. Clients select that website directory (or an exported website root); media paths remain website-relative. The initial personal files are frozen upstream after release, with evolving examples kept under `demo/`. The former separate starter template was removed before the 0.2.0 release; `site/` itself can be copied as the complete website. A static welcome `index.html` remains at the repository root as a friendly fallback, linking to the real site, both demos, and current setup guidance; it is not part of the normal website deployment.

The folder layout passed ad hoc checks for JSON, Python/JavaScript syntax, HTML/documentation links, local media, personal metadata generation, and repeatable output. All 4,354 tracked media/icon files and the shared renderer/stylesheet retained their contents. Nine desktop/mobile Chrome views covered the empty site at a subpath and as an isolated deployment, both demos, threaded detail, and code highlighting/wrapping. A first-post/detail check passed, and the isolated server returned 404 for repository guides, scripts, and demos. A temporary Git merge preserved customised HTML, config, posts, feeds, profile assets, extra personal media, and ancestry while adopting shared code/version changes. The 0.2.0 workflow YAML and shell syntax passed locally; its Pages workflow had not been executed on GitHub before release. There is no in-repository test suite.

The root welcome page passed Chrome checks at 1365, 768, 390, and 320px with JavaScript disabled, including local links, no horizontal overflow, and keyboard focus/navigation to the actual site.

The highlighted sample is a generic JavaScript greeting post with inline syntax tokens and a long line for trying the wrap control. Chrome checks passed for highlighted feed/detail views, the alternate design, mobile code scrolling, multiple languages/snippets, plain-code fallback, literal HTML escaping, and preview suppression. Ad hoc checks exercised all nine token types and verified matching browser/feed behaviour for valid, malformed, and stale tokens.

Snippet text now defaults to `0.85rem`, adjustable through `theme.fontSizes.code`. Chrome checks passed for overflow-only wrap controls, responsive resizing, independent snippets, preserved source/highlighting, keyboard activation, configurable labels, and feed/thread controls that do not navigate the post. Wrapped snippets retain the toggle so readers can restore horizontal scrolling.

Chrome smoke checks passed for default and alternate-design feed/detail views, reply click and keyboard navigation, related colours, hidden emoji/handles, filtering, grouped pagination, pinned replies, media, and mobile layouts. Ad hoc checks confirmed browser/feed agreement for missing and cyclic parent relationships, escaped related links, and regenerated feed output. Detail cards use the same styling as feed cards, with keyboard focus indicators and an accessible current-post marker.

The source cleanup was checked against the previous renderer with ad hoc comparisons of mixed content, previews, tokens, emoji, pinning, threading, filtering, pagination, and details. Twenty desktop/mobile browser views retained their text, links, card sizes, controls, and site styles. Page metadata and both generated feeds stayed byte-for-byte identical, and browser checks passed for the shared mouse/keyboard navigation path.

NovaNet 0.3.0 removes the supplied GitHub Actions workflows and documents release branches with optional feature branches. The desktop sidebar now fits the profile photo; mobile profiles keep the photo beside top-aligned text. Profile headings are capped at `2.2rem`, with single-word identities fitted to one line. Configured feed links appear as footer text links, and filtered counts use “post” or “posts”. No HTML or data migration or feed regeneration is required; owners using the removed Pages workflow need their own publishing integration.

Release checks covered version alignment, all seven JSON files, local media and documentation references, HTML mounts, Python/JavaScript syntax, unchanged demo output after regeneration, and frozen initial personal files. A real Git merge into an isolated personalised descendant preserved 81 personal files byte-for-byte, including custom HTML and an owner hosting workflow. Nine combined Chrome checks covered both demos, filtering, thread details, and the personalised site's desktop/mobile feed, pagination, code detail, and subpath hosting; there were no runtime exceptions or horizontal overflow. Serving only the website returned 404 for repository docs, scripts, and demos. These were ad hoc checks, not an in-repository automated suite.

NovaNet 0.3.1 clarifies that consumer sites are independent projects using the standard update paths. Product release fixtures use fictional site data. This patch updates documentation and the release version; the website implementation and data retain their 0.3.0 contents.

NovaNet 0.3.2 specifies the existing inline Markdown parser's exact behaviour and supplies 85 shared source/HTML fixtures. The temporary Python feed helper now uses the browser's whitespace character set for emphasis and link-destination trimming. Existing HTML and post/config data need no migration; affected sites regenerate feeds as described in the changelog.

Release checks passed for version alignment, JSON, local media and documentation references, HTML mounts, Python/JavaScript syntax, unchanged demo output after regeneration, and frozen initial personal files. All 85 fixtures and 124 additional whitespace cases agree between browser and feed parsing, including an exhaustive Unicode whitespace-set comparison. A release merge into a temporary fictional descendant preserved 16 personal files byte-for-byte and release ancestry; regeneration corrected all four original whitespace discrepancies in paragraph/quote content and produced repeatable RSS and JSON feeds. HTTP checks verified its customised shell, implementation files, fictional media, version, and feeds, with repository guides, scripts, and demos excluded. In-app browser smoke checks were unavailable because of a tooling configuration error; this release does not change the website renderer or stylesheet. These were ad hoc checks, not an in-repository automated suite.

NovaNet 0.4.0 replaces the recursive inline Markdown parser with a flat, single-line grammar for emphasis, plain-label links, and single-backtick code. It keeps the website and manual helper dependency-free. Unsupported and invalid expressions retain literal source. The [decision record](docs/decisions/inline-markdown.md) explains why the requirements do not justify full CommonMark or library dependencies. The 114 shared fixtures define independent client conformance. Existing JSON and HTML need no structural migration; owners review changed formatting and regenerate both feeds.

Release checks passed for version alignment, all eight JSON files, local media and documentation references, HTML mounts, Python/JavaScript syntax, matching conformance data, and unchanged demo output after regeneration. All 114 inline fixtures agree with the browser and Python helper; independent client conformance is specified by the same table. A real merge into a fictional personalised descendant preserved 17 personal files and release ancestry, and feed regeneration changed only the two feeds with repeatable output. Eleven desktop/mobile Chrome views covered both demos, detail formatting, threads, filtering, pagination, custom HTML, and subpath hosting. Code wrapping and emoji handling passed, with no runtime exceptions or horizontal overflow. Initial/demo RSS remained valid, and an isolated website deployment excluded repository documentation and tooling. The in-app browser could not initialise because of a tooling configuration error; local headless Chrome supplied the browser checks. These were ad hoc release checks, not an in-repository test suite.

NovaNet 0.4.2 documents copy-based setup and updates alongside Git workflows. New-site creation is optional for clients, which may bundle a supported release's `site/` or offer repository cloning. No website HTML changes, data migrations, or feed regeneration are required.

NovaNet 0.4.3 introduced the fork-first setup guidance and documented matching template exports, tags, and releases. The current guidance supersedes that setup recommendation with **Use this template**, creating an independent repository. The 0.4.3 deployable website changed only its `VERSION`; HTML, rendering, styles, starter data, media, and generated feeds retained their previous bytes. No HTML changes, data migrations, or feed regeneration were required. Documentation-only releases also advance the template version and tag.

NovaNet 0.4.4 makes **Use this template → Create a new repository** the standard setup path. The resulting independent repository takes shared updates through the copy-based process; existing forks retain their upstream and layout. Setup, client, welcome-page, and release-validation guidance agree on that distinction. The deployable website changes only `VERSION`, with a matching template version and tag. No required HTML changes, data migrations, or feed regeneration.

Release checks passed for aligned version declarations, all eight JSON files, both RSS feeds, 49 local documentation links/anchors, and welcome-page links. Four temporary fictional fixtures exercised a product descendant merge, an existing template-fork merge, an independent template-created repository's copy-based update, and a copied website outside Git. Each preserved all 15 personal files byte-for-byte, including customised HTML, ordered posts, config, feeds, media, a personal page, and hosting configuration. HTTP previews served the completed websites and excluded product documentation. Merge ancestry and independent repository history were checked separately. These were ad hoc release checks; website rendering, styles, starter data, and generated feeds are unchanged.

NovaNet 0.4.5 prepares an explicitly requested starter-image refresh: the initial config selects the new JPG silhouette, and removes the superseded SVG. This is a pre-rollout change with no deployed users requiring migration. No HTML changes, data migrations, or feed regeneration are required.

Ad hoc checks passed for JSON/RSS parsing, the configured profile asset, and unchanged demo output after regeneration. Four fictional release fixtures exercised product/template descendant merges and independent-template/copied-site updates, preserving all 15 personal files in each fixture and their applicable history. Merge fixtures preserved customised config when adopting the starter change. HTTP previews verified the completed fixtures and deployment boundary. The JPG was inspected directly; browser rendering checks were unavailable because no browser surface was connected. Product and template `main` branches and annotated `v0.4.5` tags are published; no GitHub release pages were requested. The obsolete SVG is removed. With explicit owner approval, the unpublished local `v0.4.5` tags are replaced to include this correction, and the template is re-exported from the corrected product tag. Final checks verify the configured JPG exists, no deployable files reference the old SVG, and both tagged website trees match exactly.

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

Posts may use `previewImages` (`none`, `first`, or `all`) and `previewCode` (`none`) to override feed-preview behavior for longer mixed-content posts. Marking blocks with `preview: true` shows exactly those blocks in the feed.

### Configuration And Demo Designs

Site identity, profile content, feature switches, labels, and most design tokens live in `config.json`. CSS custom properties allow runtime configuration without generating the stylesheet. A second demo shows a substantially different theme against the same posts and renderer. Personal sites use one config; optional previews of proposed settings belong in client applications, keeping unsaved changes outside the completed site files.

### OpenMoji

NovaNet vendors all standard OpenMoji SVGs instead of requiring an import step when posts introduce new emoji. This increases repository size but makes posting and static deployment predictable. Custom named OpenMoji support was removed from NovaNet.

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

### Updates For NovaNet-Powered Sites

- The supported workflows are documented in [UPDATING.md](UPDATING.md): create an independent repository with **Use this template** or copy website files, then adopt shared files from published releases through copy-based updates. Existing template and product forks retain Sync fork/tagged merges. Local file setup, clients, static hosting, and copy-based updates do not require Git.
- Site-owned HTML keeps metadata and customisations out of upstream merges. Required shell-contract changes need breaking releases and explicit migration instructions. Each consumer follows the changelog for its installed version when taking an update.

### Documentation And Generated Output

- Add the companion iOS app setup, authentication, and posting workflow when those details are ready.
- Review and implement the file-editing requirements in [CLIENT_APPLICATION_SPEC.md](CLIENT_APPLICATION_SPEC.md), choosing file access/export, metadata/feed generation, highlighter/language set, media preparation, and preview. Clients must prepare all static output without the updater; remove that helper once replacement client generation is available and validated. The specification is written; client implementation and any app-specific authentication/publishing documentation remain separate work.

### Deferred TODOs

- Audit and prune personal media that is unused by the NovaNet samples.
- Choose and add an explicit licence for NovaNet before treating the public template as fully packaged for reuse.
- Consider lightweight, dependency-free schema checks and automated browser coverage if they can be added without undermining the beginner-friendly workflow.

## Unresolved Questions

- How should external clients present required migration or regeneration steps after a shared implementation update, without treating a changed VERSION as proof that a migration is complete?
