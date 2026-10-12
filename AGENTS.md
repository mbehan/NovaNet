# NovaNet Agent Guide

## Scope And Source Of Truth

NovaNet is a configurable static website for publishing a personal short-post feed on a site the user controls. The `main` branch of the NovaNet repository is the product and the source of truth for all shared development.

The older mbehan.com repository currently contains the personal deployment and some features not yet ported to NovaNet. Do not implement shared product features only in that repository. The intended end state is for mbehan.com to contain only its own configuration, posts, and assets over the NovaNet implementation.

Treat the current code as authoritative. Historical workflows described in Git history or old conversations may have been deliberately removed.

## Architecture

- `index.html` is the main page shell. Keep the profile, posts, and footer mount points used by `script.js`.
- `style.css` contains shared layout and visual styles. Theme values supplied by config are exposed through CSS custom properties.
- `script.js` loads config and posts, applies runtime theme settings, and renders feed/detail views.
- `config.json` contains site metadata, profile data, asset paths, feature flags, labels, and theme settings.
- `posts.json` is the canonical post data.
- `config_sandbox.json` and `sandbox.html` provide an alternate visual configuration using the same posts, renderer, and stylesheet.
- `assets/` contains profile and favicon assets, post media, link-preview images, video posters, and vendored OpenMoji SVGs.
- `scripts/update-site.py` applies config values to static page metadata and regenerates RSS and JSON Feed output in `feeds/`.
- `.github/workflows/update-site.yml` runs the updater after relevant changes and commits generated metadata/feed updates.

The production site has no application server, database, framework, npm dependency, or required JavaScript build step. It must remain deployable as static files.

## Post Data Contract

Posts are an array in `posts.json`. Preserve their intended display order in the file; the browser does not generally sort them by date.

Each post has:

- A stable, unique string `id`, which is used in URLs.
- A `date` in `YYYY-MM-DD` format.
- A `content` array.
- An optional Unicode `emoji`.
- An optional `parentId` string matching another post's `id` to continue or reply to it.
- Optional display fields such as `pinned`, `previewImages`, and `previewCode`.

Supported content blocks are:

- `paragraph`: `text`
- `quote`: `text`
- `code`: `code`, with optional `language`, `label`, and externally prepared `tokens`
- `image`: `src`, with optional `alt`
- `video`: `src`, with optional `poster`, `alt`, and `typeHint`
- `link`: `url`, with optional `title`, `description`, `site`, and `image`

Posts use one content-array format. Do not restore older parallel post shapes.

Code highlighting uses optional `tokens`, an array of objects with literal string `text` and optional `type`. Allowed types are `keyword`, `call`, `property`, `type`, `string`, `number`, `comment`, `dotAccess`, and `preprocessing`. Token text must concatenate to the exact `code` string, including whitespace. Browser and feed renderers escape token text and emit only allowlisted colour spans; absent, empty, malformed, unsupported, or stale tokens fall back to escaped plain code. Never insert externally supplied highlighting HTML directly.

Threads group before filtering and pagination and count as one feed item. Any pinned member pins the thread; any emoji match includes the whole thread. Detail pages show the full thread with the same card styling as the feed; `aria-current` identifies the selected member without a visual outline. Roots appear first, followed by replies grouped by depth. Missing parents leave posts as roots, while cyclic relationships remain standalone. Use only `parentId`, not legacy spellings. Feeds retain separate entries with links to related posts.

## Implementation Conventions

- Prefer plain HTML, CSS, vanilla JavaScript, JSON, and Python's standard library.
- Keep the beginner deployment path simple. Do not reintroduce npm, a build directory, a local CMS, server-side post insertion, or asset stamping without an explicit architectural decision.
- Posting tools belong outside this repository. The companion app is expected to update `posts.json`, upload media, supply enriched link metadata, and provide video posters.
- Syntax token generation belongs in the companion app or another external posting tool. Future external-tool requirements must cover language/highlighter selection, mapping to the token allowlist, exact source preservation, regeneration after code edits, and omission of tokens when highlighting is unavailable. NovaNet only validates and displays supplied tokens; do not restore the old Node/Swift generator or a separate snippet manifest.
- Put link-preview and video-poster metadata directly in the relevant content block in `posts.json`.
- Keep site and visual choices configurable where practical. Use `config.json` and existing CSS custom properties before hard-coding deployment-specific values.
- Keep configurable settings discoverable in the sample configs and README. JSON files cannot contain comments; explain settings in the README and use brief section comments to orient readers in the source.
- Keep the sandbox on the shared renderer and stylesheet so it exercises real configuration behavior.
- Preserve HTML escaping and the allowlist for Markdown link protocols. Post text supports only the project's lightweight inline Markdown, not arbitrary HTML.
- If the post schema changes, update the browser renderer, feed generator, README examples, and external-tooling contract together.
- OpenMoji files are vendored so browsers do not need to fetch icons at runtime. Keep visible OpenMoji attribution whenever `features.openmoji` is enabled.
- Preserve the existing approachable code comments and structure. This project is intended to be understandable and customisable by people without a full development environment.
- Preserve the README's light, concise voice and its existing Irish/British spelling style.

## Development And Validation

Serve the repository over HTTP because the browser fetches JSON files:

```sh
python3 -m http.server 8000
```

After changing `config.json` or `posts.json`, run:

```sh
python3 scripts/update-site.py
```

Before handing off a change:

1. Confirm edited JSON parses successfully.
2. Run `scripts/update-site.py` when its inputs or feed behavior changed and inspect the generated diff.
3. Check Python syntax when the updater changed.
4. If Node happens to be installed, `node --check script.js` is a useful optional syntax check; Node is not a project requirement.
5. Smoke-test the main feed and relevant detail, filtering, pagination, media, responsive, and sandbox behavior in a browser, proportional to the change.
6. Confirm referenced local media exists and check `git status` for accidental generated or unrelated changes.

There is currently no automated test suite or in-repository post schema validator. Do not imply that automated coverage exists.

## Maintaining This Guide

Keep `AGENTS.md` accurate as NovaNet evolves. Update it when architecture, data contracts, conventions, branch ownership, or development workflows materially change. Do not add routine implementation history or temporary task notes; those belong in commits or `PROJECT_STATUS.md` when they affect the handoff.
