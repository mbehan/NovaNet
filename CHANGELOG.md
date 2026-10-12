# NovaNet Changelog

NovaNet and its client application specification share a release version. Each `vX.Y.Z` tag preserves the implementation and specification together. See [Versioning](README.md#versioning) for the release policy.

## 0.1.0 — 12 October 2026

First versioned NovaNet release, establishing a baseline for independently maintained websites and client applications.

- Configurable static website with a shared renderer, responsive layouts, and an alternate sandbox configuration.
- One ordered post format supporting paragraphs, quotes, code, images, videos, and link cards.
- Threads, pinned posts, emoji filtering, pagination, and configurable feed previews.
- Safe display of externally prepared syntax tokens, compact code text, and an overflow-only wrap control.
- RSS and JSON Feed output, managed page metadata, and current Python/Action maintenance tools.
- Client specification for creating, editing, and deleting posts, editing configuration, and preparing complete static files. Clients own metadata and feed generation without requiring the updater or Action; authentication and publishing integrations are outside scope.
- A root `VERSION` file for identifying the implementation independently of Git history.

Client applications still need to implement and validate these requirements. Removing the existing maintenance tools, deciding the NovaNet licence, pruning unused media, evaluating the sandbox, and designing how site owners adopt updates remain outstanding work in [PROJECT_STATUS.md](PROJECT_STATUS.md).
