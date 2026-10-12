# NovaNet Changelog

NovaNet and its client application specification share a release version. Each `vX.Y.Z` tag preserves the implementation and specification together. See [Versioning](README.md#versioning) for the release policy.

## 0.2.0 — Unreleased

- Move example HTML, config, posts, feeds, and non-shared media into `demo/`. Personal root files are added and tracked only in each site's fork.
- Make `index.html` site-owned. Clients preserve its customised markup and update only managed metadata; shared rendering and styling remain in JavaScript and CSS.
- Provide a static welcome page for fresh forks, with the default NovaNet look, demo links and setup guidance. Owners replace it during explicit setup; the upstream placeholder stays fixed in later releases.
- Replace the sandbox with an alternate demo at `demo/alternate.html`, using `demo/config_alternate.json` and the same sample posts. Personal sites use one config; optional client previews keep proposed changes separate until applied.
- Refresh sample copy to explain the post types in a light, generic voice, with all six content blocks demonstrated. Both demo designs use a shared generated placeholder portrait.
- Document Sync fork as the normal update path, tagged updates as an alternative, and `main` as the branch for completed releases. Required HTML contract changes need breaking releases and explicit instructions.
- Resolve shared OpenMoji assets relative to the renderer so demo and subpath pages use the same icons.
- Add `--site-dir` to the temporary updater and adapt the optional Action for demo-only and initialised-site repositories.
- Keep all existing media during the move; unused-media pruning and the licence decision remain deferred.

**Migration:** 0.1.0 sites must follow the [one-time layout migration](UPDATING.md#one-time-migration-from-010) before ordinary Sync fork updates. Restore personal root HTML, data, feeds and assets after the upstream moves, and regenerate metadata and both feeds. The old sandbox files are no longer part of NovaNet; keep a copy of any customisations before discarding them. Existing personal HTML bindings and post/config schemas do not require changes; demo copies need root-relative script/style links during setup. Hosting still requires only static files.

## 0.1.0 — 12 October 2026

First versioned NovaNet release, establishing a baseline for independently maintained websites and client applications.

- Configurable static website with a shared renderer, responsive layouts, and an alternate sandbox configuration.
- One ordered post format supporting paragraphs, quotes, code, images, videos, and link cards.
- Threads, pinned posts, emoji filtering, pagination, and configurable feed previews.
- Safe display of externally prepared syntax tokens, compact code text, and an overflow-only wrap control.
- RSS and JSON Feed output, managed page metadata, and current Python/Action maintenance tools.
- Client specification for creating, editing, and deleting posts, editing configuration, and preparing complete static files. Clients own metadata and feed generation without requiring the updater or Action; authentication and publishing integrations are outside scope.
- A root `VERSION` file for identifying the implementation independently of Git history.

Client applications still need to implement and validate these requirements. See [PROJECT_STATUS.md](PROJECT_STATUS.md) for current outstanding work, including replacing the existing maintenance tools, deciding the NovaNet licence, and pruning unused media.
