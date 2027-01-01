# NovaNet Agent Guide

## Scope And Source Of Truth

NovaNet is a configurable static website for publishing a personal short-post feed on a site the user controls. The `main` branch of the NovaNet repository is the product and the source of truth for all shared development.

Consumer sites are independent projects. Shared product features and fixes are developed in NovaNet; each consumer chooses when to adopt published releases through the documented update process.

Creating an independent repository from the public [novanet-template](https://github.com/mbehan/novanet-template) with **Use this template → Create a new repository** is the standard way to start a NovaNet website. Keep this as the primary setup path in README, welcome-page, and other onboarding guidance. Template-created sites have independent history and use copy-based updates, without GitHub Sync fork. Forking or cloning this product repository is an advanced/developer option. The template distributes only this product's released `site/` contents at its root, plus repository housekeeping (`.gitignore` and its existing `LICENSE`). It is a release destination, not another development source. Product documentation, demos, tools, and the root welcome page stay here.

Treat the current code as authoritative. Historical workflows described in Git history or old conversations may have been deliberately removed.

## Architecture

- `site/` is the complete deployable website. Publish its contents as the website root; repository docs, scripts, and demos are not part of the deployment.
- Root `index.html` is a static, self-contained welcome page for people opening or accidentally hosting the repository root. Keep its links to the real site, both demos, and setup guidance. It does not load config/posts and is not the site-owned shell or part of the normal deployment.
- `site/index.html` is the site-owned shell. Preserve its profile, posts, and footer mounts and marked head metadata. Keep the initial shell fixed upstream after this layout is released; required shell-contract changes need breaking releases and instructions for custom HTML.
- `site/style.css` contains shared layout and styles. Config exposes theme values through CSS custom properties.
- `site/script.js` loads config and posts, applies runtime theme settings, and renders feed/detail views.
- `site/config.json`, `site/posts.json`, `site/pages.json`, `site/feeds/`, and `site/assets/site/` are initially supplied personal files, owned by each consumer. The feed starts empty. Keep these initial files fixed upstream after release; never add or alter files at personal paths in ordinary shared updates. Evolve examples under `demo/` and default settings in shared code instead. Required data/output changes are documented steps for site owners or clients.
- `site/VERSION` identifies the shared implementation and moves with product releases, not personal edits.
- `demo/index.html` and `demo/alternate.html` use configs and posts in `demo/`, linking the single shared renderer and stylesheet in `site/`. The alternate head is maintained with `demo/config_alternate.json`; both demos link the default demo's feeds. Personal sites use one config; previews of proposed settings belong in clients.
- `site/assets/openmoji/` contains shared vendored SVGs. Icons resolve relative to `script.js`, supporting demos and subpath hosting. Personal media uses website-relative paths such as `assets/site/photo.jpg`, stored at repository `site/assets/site/photo.jpg`. Demo assets, including retained unused media pending an audit, stay in `demo/assets/site/`.
- `scripts/update-site.py` refreshes metadata and feeds in `site/` by default; `--site-dir` selects another website directory such as `demo/` or a temporary fixture.
- Optional `pages.json` holds standalone pages that use the same content blocks as posts and stay out of the feed, feeds and prepared data. One file keeps the list, titles and order together. Keep the renderer, helper checks and [format](docs/pages.md) in sync.
- Optional `posts-first-page.json`, `posts-index.json` and `posts-data/` are owner-managed outputs generated from `posts.json`. The starter operates without them. Use `--prepare-post-data` to opt in with the helper. Keep the renderer, helper and [format contract](docs/prepared-post-data.md) in sync.
- Demo metadata and feeds are refreshed locally with `python3 scripts/update-site.py --site-dir demo` and reviewed before release. Do not regenerate the initial personal files upstream.
- Hosting setup and publishing, including GitHub Pages integration, belong to external tooling or the chosen host. NovaNet supplies no GitHub Actions workflows. Clients or manual editors prepare all output before the completed contents of `site/` are published.

Use `novanet-template` to create an independent repository for normal setup, with the website at the repository root. Copying the complete `site/` folder from a release remains supported for manual or client-created sites, with no Git, account, repository ancestry, or path rewriting required; present it as an alternative after template-based creation. Existing product forks can continue to personalise `site/`, and existing template forks retain their root layout and upstream. Keep the website self-contained and support copy-based updates alongside existing Git workflows. File contracts use paths relative to the website folder. See [UPDATING.md](UPDATING.md) for ownership and update contracts.

The production site has no application server, database, framework, npm dependency, or required JavaScript build step. It must remain deployable as static files.

## Post Data Contract

Posts are an array in `posts.json`. Preserve their intended display order in the file; the browser does not generally sort them by date.

Each post has:

- A stable, unique string `id`, which is used in URLs.
- A `date` in `YYYY-MM-DD` format.
- A `content` array.
- An optional Unicode `emoji`.
- An optional `parentId` string matching another post's `id` to continue or reply to it.
- Optional display fields such as `pinned`, `previewImages`, and `previewCode`. Any block can have `preview: true` to choose the post's feed blocks.

Supported content blocks are:

- `paragraph`: `text`
- `quote`: `text`
- `code`: `code`, with optional `language`, `label`, and externally prepared `tokens`
- `image`: `src`, with optional `alt` and plain-text `caption`
- `video`: `src`, with optional `poster`, `alt`, `typeHint`, and plain-text `caption`
- `link`: `url`, with optional `title`, `description`, `site`, and `image`

Posts use one content-array format. Do not restore older parallel post shapes.

Code highlighting uses optional `tokens`, an array of objects with literal string `text` and optional `type`. Allowed types are `keyword`, `call`, `property`, `type`, `string`, `number`, `comment`, `dotAccess`, and `preprocessing`. Token text must concatenate to the exact `code` string, including whitespace. Browser and feed renderers escape token text and emit only allowlisted colour spans; absent, empty, malformed, unsupported, or stale tokens fall back to escaped plain code. Never insert externally supplied highlighting HTML directly.

Threads group before filtering and pagination and count as one feed item. Any pinned member pins the thread; any emoji match includes the whole thread. Detail pages show the full thread with the same card styling as the feed; `aria-current` identifies the selected member without a visual outline. Roots appear first, followed by replies grouped by depth. Missing parents leave posts as roots, while cyclic relationships remain standalone. Use only `parentId`, not legacy spellings. Feeds retain separate entries with links to related posts.

## Implementation Conventions

- Prefer plain HTML, CSS, vanilla JavaScript, JSON, and Python's standard library.
- Keep the beginner deployment path simple. Do not reintroduce npm, a build directory, a local CMS, server-side post insertion, or asset stamping without an explicit architectural decision.
- Posting tools belong outside this repository. Clients are expected to update `posts.json`, prepare media files, supply enriched link metadata, and provide video posters. Uploading or publishing those completed files is an optional integration outside the current client file-editing specification.
- [CLIENT_APPLICATION_SPEC.md](CLIENT_APPLICATION_SPEC.md) defines client file-editing requirements for posting, editing, deletion, config editing, and preparing all assets, managed HTML metadata, and feeds. Clients must produce complete static files ready to preview or publish without relying on a GitHub Action or `update-site.py`; assume the script will be removed in future. Authentication and publishing integrations are outside this specification. Keep the spec aligned with the implemented file contracts.
- [docs/configuration-reference.json](docs/configuration-reference.json) is versioned client documentation, with its format in [docs/configuration-reference.md](docs/configuration-reference.md). Keep its version, coverage, defaults, automatic relationships, starter choices and editor wording aligned with each release; run `node scripts/check-config-reference.mjs`. Fixed defaults in the renderer, CSS and output helper must match the starter; preserve explicit empty values and automatic inheritance. Keep the reference outside `site/` and template exports. The 0.7.0 expansion to all fixed base labels is an explicitly authorised exception to the fixed-personal-file rule; existing sites keep their own configs and omissions. The 1.0.0 move from listed colours, text sizes, corners and shadows to shared settings is another authorised exception. Never materialise individual colours, text sizes, corners, shadows or optional extra plural forms in the starter.
- Syntax token generation belongs in the companion app or another external posting tool. The client spec covers language/highlighter selection, token mapping, source preservation, regeneration after edits, and plain-code fallback. NovaNet only validates and displays supplied tokens; do not restore the old Node/Swift generator or a separate snippet manifest.
- Put link-preview and video-poster metadata directly in the relevant content block in `posts.json`.
- `theme.palette` is the one everyday colour setting. Palettes live in `site/script.js`, with their names and descriptions in the configuration reference and page backgrounds in the output helper; the consistency check compares all three and enforces text contrast. Look at a new or changed palette in feed, thread and code views on desktop and phone widths before release. `confetti` is the default and must match the CSS fallbacks. Individual `theme.colors`, `theme.postBackgrounds` and `theme.colorScheme` values are optional, advanced and hand edited; they replace the palette's. The shared shadow colour is `theme.shadowColor`. Derive secondary tints/borders from those semantic roles rather than adding hard-coded paint values or widget-specific settings. [Theme Colours](docs/theme-colours.md) defines surface/text relationships and the 0.4.x migration. Defaults in shared code/CSS must agree. Keep client requirements and managed `theme-color` metadata aligned when the model changes.
- `theme.textScale` is the one everyday text-size setting. Individual sizes in `theme.fontSizes` and `theme.fontSizes.overrides` are optional, advanced and hand edited; a saved size is used as written and is never scaled. [Text Sizes](docs/text-sizes.md) defines defaults, inheritance and client requirements. The scaled defaults live in `site/style.css`; keep them aligned with the configuration reference and leave individual sizes out of the starter. Multiply by `--text-scale` only in sizes that do not follow another size. Gallery counts have an independent default, not an emoji-size dependency.
- `theme.radiusScale` is the one everyday corner setting, and `theme.shadowScale`, `theme.shadowColor` and `theme.shadowDirection` shape every shadow. Individual `theme.radii` and `theme.shadows` values are optional, advanced and hand edited; a saved value is used as written. New corners and shadows in the stylesheet must follow the shared settings. [Rounded Corners And Shadows](docs/corners-and-shadows.md) defines defaults and client requirements; keep `site/style.css` and the configuration reference aligned with it.
- Keep interface wording in optional `labels`, following [Labels And Wording](docs/labels.md). Substitute named placeholders once as plain values and escape for the destination context; keep the full OpenMoji attribution fixed. Keep generated-feed and metadata label defaults aligned with the renderer. Distinguish page/post navigation and keep wrap-control tooltips/accessibility names in sync.
- Links to the website's RSS and JSON feeds remain configured in `profile.links` but render as text links in the footer. Other profile links and the location badge stay in the sidebar. Preserve configured feed labels, URLs, and order, and retain visible OpenMoji attribution when enabled.
- Keep the README concise and focused on product development. Direct website creators to the template README at the top; keep onboarding, app promotion, hosting options, and example websites there rather than duplicating them here. Keep hand-editing and script instructions in [MANUAL_EDITING.md](MANUAL_EDITING.md), and detailed file contracts in the client specification. Keep settings discoverable in site/demo configs and use brief section comments to orient readers in the source; JSON cannot contain comments.
- Keep both demos on the shared renderer and stylesheet so they show real configuration behaviour. Navigation must stay on the current demo page.
- Preserve HTML escaping and the allowlist for Markdown link protocols. NovaNet inline Markdown is a dependency-free, flat, single-line grammar: asterisk emphasis, bold and combined bold italic, plain-label links, and single-backtick code. Paragraphs additionally support unindented headings and flat lists. Consume invalid or unsupported inline expressions as literal source; never recursively render their contents. Keep the browser and feed helper aligned with the client spec and shared fixtures. See the [inline Markdown design decision](docs/decisions/inline-markdown.md) for background.
- If the post schema changes, update the browser renderer, feed generator, README examples, and external-tooling contract together.
- OpenMoji files are vendored so browsers do not need to fetch icons at runtime. Keep visible OpenMoji attribution whenever `features.openmoji` is enabled.
- The initial globe favicons also use OpenMoji artwork. Keep their accompanying licence credit when retaining those files, even if `features.openmoji` is disabled; that flag only controls in-page emoji rendering.
- Preserve the existing approachable code comments and structure. This project is intended to be understandable and customisable by people without a full development environment.
- Preserve the README's light, concise voice and its existing Irish/British spelling style.

## Development And Validation

### Before Starting New Features

Before making any file edits for a new feature, prompt the user to decide whether it is a standalone release or part of a larger release, and whether to use an existing release branch, create a release branch, or work on a separate feature branch. Read-only inspection is allowed first so the prompt can include a useful recommendation. Wait for the user's decision before editing files anywhere or creating/switching branches for that feature; silence does not settle the choice. If the user has already explicitly agreed the release scope and branch arrangement for that feature in the current conversation, follow that decision without asking again.

Use [Preparing NovaNet Releases](UPDATING.md#preparing-novanet-releases) as the default process: combine planned changes on one release branch, with separate feature branches optional for substantial, independent, concurrent, or separately reviewed work. A single development branch can serve as the release branch for a small release. Only completed, validated releases reach `main`.

### Release Versioning

`site/VERSION` is the NovaNet implementation version. The client specification uses the same release version; each annotated `vX.Y.Z` tag preserves the implementation and specification together. Keep `site/VERSION`, the spec heading/version declaration, README release reference, and changelog aligned when preparing a release. Do not change a released tag or bump the implementation version for ordinary post/config edits.

Before `1.0.0`, use patch releases for compatible fixes and documentation clarifications, and minor releases for features or contract changes. After `1.0.0`, breaking contracts require a major release. Document required HTML changes, data migrations, and output regeneration explicitly in `CHANGELOG.md`. Client apps use their own versions and declare the NovaNet releases they support.

Template-created and copied sites use the shared-file replacement and preservation workflow in UPDATING.md. GitHub Sync fork remains available for existing forks and follows `main`; template creation also uses the current default branch. Develop shared changes on branches, then merge completed, validated releases to `main` with aligned version files and an annotated tag. Preserve merge ancestry when integrating updates into existing forks. Do not publish intermediate product commits to `main`. Git is required for the merge workflow, not for ordinary client file editing or static hosting. Before releasing, exercise the merge on a temporary personalised descendant fixture, preserving custom HTML and site data. Build the fixture from a NovaNet release and fictional settings, posts, and media. Consumer repositories and deployments remain outside NovaNet's maintenance and release work.

Every release also synchronises the tagged product's `site/` tree to `novanet-template` and creates the same annotated `vX.Y.Z` tag there, starting with `v0.4.2`. Follow [Synchronising The Website Template](UPDATING.md#synchronising-the-website-template): preserve template history and housekeeping, verify exact path/content parity, and push both repositories’ release branches and matching annotated tags when publication is authorised. GitHub release pages are optional and created only when explicitly requested; their absence must not block publication. Record release changes and migration requirements in the product changelog; the template annotated tag must link to the matching tagged product changelog and repeat its migration requirements. A release handoff must state if either repository remains unpublished. Never merge the product repository into the template or add product-only files there. Validate future updates against a fictional personalised website copied from the previous template release into a new repository with independent history. Exercise copy-based upgrades without importing template ancestry, as well as the existing product/copy and template-fork merge fixtures.

Documentation-only patches follow the same rule: advance product `site/VERSION` and template root `VERSION`, and publish matching tags even when the rest of the website is unchanged. Release notes must make that limited change and any migration requirements clear.

### Local Checks

Serve the repository over HTTP because the browser fetches JSON files:

```sh
python3 -m http.server 8000
```

After changing `site/config.json` or `site/posts.json` in an existing personal product fork, run:

```sh
python3 scripts/update-site.py
```

Template-created repositories and existing template forks have their website at the repository root and no bundled helper. Use a conforming client or the matching product release's helper with `--site-dir /path/to/my-website`.

Preview `/site/` when serving the repository, or serve only the website with `python3 -m http.server 8000 --directory site`. Preview examples at `/demo/index.html` and refresh them with `python3 scripts/update-site.py --site-dir demo`. In product releases, leave initial personal files fixed; use temporary copies outside the checkout for personalisation and update validation.

Before handing off a change:

1. Confirm edited JSON parses successfully.
2. Run `scripts/update-site.py` when its inputs or feed behavior changed and inspect the generated diff.
3. Check Python syntax when the updater changed.
4. If Node happens to be installed, `node --check site/script.js` is a useful optional syntax check; Node is not a project requirement.
5. Smoke-test the main feed and relevant detail, filtering, pagination, media, responsive, and alternate-demo behaviour in a browser, proportional to the change.
6. Confirm referenced local media exists and check `git status` for accidental generated or unrelated changes.

There is currently no automated test suite or in-repository post schema validator. Do not imply that automated coverage exists.

## Maintaining This Guide

Keep `AGENTS.md` accurate as NovaNet evolves. Update it when architecture, data contracts, conventions, branch ownership, or development workflows materially change. Do not add routine implementation history or temporary task notes; those belong in commits or `PROJECT_STATUS.md` when they affect the handoff.
