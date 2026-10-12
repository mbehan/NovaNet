# NovaNet Agent Guide

## Scope And Source Of Truth

NovaNet is a configurable static website for publishing a personal short-post feed on a site the user controls. The `main` branch of the NovaNet repository is the product and the source of truth for all shared development.

The older mbehan.com repository currently contains the personal deployment and some features not yet ported to NovaNet. Do not implement shared product features only in that repository. The intended end state is for mbehan.com to contain only its own configuration, posts, and assets over the NovaNet implementation.

Treat the current code as authoritative. Historical workflows described in Git history or old conversations may have been deliberately removed.

## Architecture

- Root `index.html` initially contains a static welcome page marked by `<meta name="novanet-page" content="welcome">`. Keep that upstream placeholder and its self-contained styles unchanged after its first release. Owners replace it during explicit setup with the site-owned shell from `demo/index.html`. Keep that shell's profile, posts, and footer mounts and marked head metadata. Compatible releases preserve the shell contract; required HTML changes need a breaking release and migration instructions.
- `style.css` contains shared layout and visual styles. Theme values supplied by config are exposed through CSS custom properties.
- `script.js` loads config and posts, applies runtime theme settings, and renders feed/detail views.
- Root `config.json` and `posts.json` are personal files added and tracked in each site's fork. NovaNet's examples live in `demo/`; never introduce upstream files at personal paths.
- `demo/config_alternate.json` and `demo/alternate.html` show a second example design using the same demo posts, shared renderer, and stylesheet. Its static head is maintained with its config; both demos link to the default demo's feeds. Personal sites use one `config.json`; configuration previews belong in clients.
- `assets/openmoji/` contains shared vendored SVGs. Icons resolve relative to `script.js` so subfolder pages work. Personal media should use `assets/site/`; existing other paths outside shared directories remain supported. Demo media lives in `demo/assets/site/`, including retained unused media pending a separate audit.
- `scripts/update-site.py` applies config values to static page metadata and regenerates RSS and JSON Feed output in `feeds/`.
- `.github/workflows/update-site.yml` runs the updater after relevant changes and commits generated metadata/feed updates. It refreshes demo output and also a personal root site when its three source files exist. This is an optional maintenance convenience, not a hosting or client dependency.

A fresh fork shows the welcome page at the root, with links to setup and the demos. Root config, posts, personal HTML, feeds, and personal assets are site-owned and committed in the owner's repository, not ignored by Git. Clients must recognise the welcome marker and offer explicit setup; it is not a personal renderer shell. See [UPDATING.md](UPDATING.md) for ownership, setup migration, and update contracts.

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
- Posting tools belong outside this repository. Clients are expected to update `posts.json`, prepare media files, supply enriched link metadata, and provide video posters. Uploading or publishing those completed files is an optional integration outside the current client file-editing specification.
- [CLIENT_APPLICATION_SPEC.md](CLIENT_APPLICATION_SPEC.md) defines client file-editing requirements for posting, editing, deletion, config editing, and preparing all assets, managed HTML metadata, and feeds. Clients must produce complete static files ready to preview or publish without relying on a GitHub Action or `update-site.py`; assume the script will be removed in future. Authentication and publishing integrations are outside this specification. Keep the spec aligned with the implemented file contracts.
- Syntax token generation belongs in the companion app or another external posting tool. The client spec covers language/highlighter selection, token mapping, source preservation, regeneration after edits, and plain-code fallback. NovaNet only validates and displays supplied tokens; do not restore the old Node/Swift generator or a separate snippet manifest.
- Put link-preview and video-poster metadata directly in the relevant content block in `posts.json`.
- Keep site and visual choices configurable where practical. Use `config.json` and existing CSS custom properties before hard-coding deployment-specific values.
- Keep configurable settings discoverable in the sample configs and README. JSON files cannot contain comments; explain settings in the README and use brief section comments to orient readers in the source.
- Keep both demos on the shared renderer and stylesheet so they show real configuration behaviour. Navigation must stay on the current demo page.
- Preserve HTML escaping and the allowlist for Markdown link protocols. Post text supports only the project's lightweight inline Markdown, not arbitrary HTML.
- If the post schema changes, update the browser renderer, feed generator, README examples, and external-tooling contract together.
- OpenMoji files are vendored so browsers do not need to fetch icons at runtime. Keep visible OpenMoji attribution whenever `features.openmoji` is enabled.
- Preserve the existing approachable code comments and structure. This project is intended to be understandable and customisable by people without a full development environment.
- Preserve the README's light, concise voice and its existing Irish/British spelling style.

## Development And Validation

### Release Versioning

`VERSION` is the NovaNet implementation version. The client specification uses the same release version; each annotated `vX.Y.Z` tag preserves the implementation and specification together. Keep `VERSION`, the spec heading/version declaration, README release reference, and changelog aligned when preparing a release. Do not change a released tag or bump the implementation version for ordinary post/config edits.

Before `1.0.0`, use patch releases for compatible fixes and documentation clarifications, and minor releases for features or contract changes. After `1.0.0`, breaking contracts require a major release. Document required HTML changes, data migrations, and output regeneration explicitly in `CHANGELOG.md`. Client apps use their own versions and declare the NovaNet releases they support.

GitHub Sync fork is the recommended update path and follows `main`. Develop shared changes on branches, then merge completed, validated releases to `main` with aligned version files and an annotated tag. Preserve merge ancestry when integrating updates into sites. Do not publish intermediate product commits to `main`. Git is required for this update workflow, not for ordinary client file editing or static hosting. Before releasing, exercise the merge on a personalised descendant repository, preserving custom HTML and site data. The v0.1.0-to-v0.2.0 layout change requires the one-time reviewed migration in UPDATING.md.

### Local Checks

Serve the repository over HTTP because the browser fetches JSON files:

```sh
python3 -m http.server 8000
```

After changing `config.json` or `posts.json`, run:

```sh
python3 scripts/update-site.py
```

In the NovaNet product checkout, update examples instead with `python3 scripts/update-site.py --site-dir demo` and preview `/demo/index.html`. Personal root files must stay absent from the upstream release tree; the fixed welcome page is the single exception. For setup and fork/update validation, use a temporary copy outside the product checkout.

Before handing off a change:

1. Confirm edited JSON parses successfully.
2. Run `scripts/update-site.py` when its inputs or feed behavior changed and inspect the generated diff.
3. Check Python syntax when the updater changed.
4. If Node happens to be installed, `node --check script.js` is a useful optional syntax check; Node is not a project requirement.
5. Smoke-test the main feed and relevant detail, filtering, pagination, media, responsive, and alternate-demo behaviour in a browser, proportional to the change.
6. Confirm referenced local media exists and check `git status` for accidental generated or unrelated changes.

There is currently no automated test suite or in-repository post schema validator. Do not imply that automated coverage exists.

## Maintaining This Guide

Keep `AGENTS.md` accurate as NovaNet evolves. Update it when architecture, data contracts, conventions, branch ownership, or development workflows materially change. Do not add routine implementation history or temporary task notes; those belong in commits or `PROJECT_STATUS.md` when they affect the handoff.
