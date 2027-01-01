# Prepared Post Data

NovaNet can browse a site using a small first-page file, an archive index, and content chunks. Publishing these files is optional. The browser discovers them by path and falls back to `posts.json` if the corresponding output is absent, unsupported, malformed, or missing a referenced chunk. Existing shells, settings, feeds, and post URLs continue to work. All paths in this guide are relative to the website root.

## Preparing A Snapshot

Generate all files from the same final `posts.json`. When posts change, update the generated files in the same operation as the canonical posts and feeds. A browser using the fast path does not fetch the archive to check freshness, so an out-of-date but structurally valid first page or index may still be used. If you stop generating them, remove both entry files as part of the update. Unreferenced chunks may be removed at the same time or kept briefly for visitors with older copies of the index.

All generated files are UTF-8 JSON objects with `formatVersion: 1`. The format version is independent of the version in `VERSION`. Preserve IDs and array order. Content references are relative to the website root, including when the file that contains the reference is in `posts-data/`.

## Order And Threads

1. Stably promote individually pinned posts to the front of the source array. The resulting list gives the `order` and each post's zero-based `position`. It also drives previous and next links.
2. Resolve each post to its root using `parentId`. A missing parent terminates the walk at the last existing post. A walk that enters a cycle treats the original post as its own root.
3. Group posts by root in first-encountered order. Sort each group by depth, then by `position`, so the root is first. Stably promote groups that contain at least one pinned post. This is the order used for feed pages and filtering.

### First Page

`posts-first-page.json` contains `total`, the number of groups in the complete feed, and `groups`, an array containing the first 20 groups or all groups if there are fewer. Each group is an array of preview records in display order. Each record has its global `position` in addition to the preview fields below. An empty archive uses `total: 0` and `groups: []`.

From 1.0.0 the first page also contains `icons`, every emoji used in the archive, for the categories in the profile area. Count the groups that contain each emoji, using the `icons` of the archive index below. Put the most used first and keep first-encountered order for ties. An empty archive uses `icons: []`. The field is an addition to format version 1. When it is missing, the browser works out the same list from `posts-index.json`.

### Archive Index And Chunks

`posts-index.json` contains `order`, an array of every post ID in navigation order, `chunks`, the array of chunk keys, and `groups`, every group in feed order. Each group object contains:

| Field | Value |
| --- | --- |
| `ids` | All member IDs in display order, starting with the root. Every ID in `order` occurs in exactly one group. |
| `icons` | Unique non-empty emoji strings on any member, in first-occurrence order. The browser compares the requested filter with these strings exactly. |
| `preview` | The zero-based index into `chunks` for the file containing all preview records for this group. |
| `detail` | The zero-based index into `chunks` for the file containing all canonical post objects for this group. |

Each chunk is a `posts-data/<key>.json` file containing `formatVersion` and `posts`, an array of records with unique IDs. The key is the lowercase hexadecimal SHA-256 of the exact UTF-8 file bytes. Publish the chunks before referencing them and reuse the URL only for identical content. Keep each group together within a chunk. A chunk can contain more than one group, but contains only preview records or only full post objects. Prefer bounded chunks. The reference helper groups up to 20 threads and starts a new chunk at approximately 128 KiB, with an exception for a single large thread. The browser fetches only the chunks for the selected page or thread.

### Preview Records

Each preview record contains the canonical `id`, `date`, and any `emoji` and `pinned` fields, plus a `preview` object. It carries the data needed by the existing card renderer:

| Field | Value |
| --- | --- |
| `blocks` | The blocks drawn in the card, in display order. |
| `photo` | True only when the full supported content is exactly one image or video. This controls caption overlays. |
| `clipped` | True when block selection or code hiding requires the “more inside” label. |
| `custom` | From 1.0.0, `true` when the post chooses its own feed blocks. Omit it for automatic previews. |

The preview blocks use ordinary content fields for paragraphs, quotes, links, images, and code. Include the source and optional tokens only for code shown in the feed. A preview video uses its poster, alternative text and any displayed caption. Playable video sources and format hints belong in detail records. In an automatic preview, include a caption only for a single-media post. An image gallery is a generated `{"type":"gallery","count":5,"images":[...]}` block, with the total number of selected images and at most the first four `{src, alt}` records. Store raw text and data. The browser applies labels, Markdown, theme, media layout and escaping when it draws the cards.

When a post [chooses its own feed blocks](../CLIENT_APPLICATION_SPEC.md#51-choosing-feed-blocks), `blocks` contains every chosen block in post order, including captions. Replace each run of two or more neighbouring chosen images that have no caption with one gallery block. Set `clipped` when at least one supported block is not chosen. Do not copy the source block's `preview` mark. The browser shows these blocks without excerpts. The field is an addition to format version 1.

Follow the [feed preview contract](../CLIENT_APPLICATION_SPEC.md#5-threads-pinning-and-feed-previews) for deciding which blocks to include. Store the full text of selected paragraph blocks. The browser chooses the excerpt and supplies the “more inside” label when it clips text within a block. Use the actual website renderer to check parity. The reference generator is `scripts/update-site.py --prepare-post-data`, and the [demo first page](../demo/posts-first-page.json) and [demo archive index](../demo/posts-index.json) contain working examples.
