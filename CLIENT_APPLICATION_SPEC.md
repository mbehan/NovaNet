# NovaNet 0.3.2 Client Application Specification

This document defines file-editing requirements for applications that create, edit, and delete NovaNet posts and edit site configuration. It applies to the companion iOS app and other authoring tools. An operation is complete when the resulting static files are ready to preview or publish; publishing them is optional and outside this specification.

**Version:** `0.3.2`, for NovaNet `v0.3.2`. The data formats and rendering notes describe this release's website behaviour. Requirements for client interfaces, file generation, conflict handling, media preparation, and deletion policies define what conforming clients must implement; they are not claims about an existing app. NovaNet and this specification share a release version; the release tag preserves both together. This document does not introduce a version field in post or config data.

Implementation references are the [browser renderer](site/script.js), [example configuration](demo/config.json), and [alternate demo configuration](demo/config_alternate.json). The current [metadata/feed generator](scripts/update-site.py) is a reference for existing output, not a client dependency: clients take over its responsibilities, and this specification assumes it will be removed in future. Keep this specification aligned when the supported contracts change.

**MUST** means required for a full-featured client. **SHOULD** means recommended unless the client has a documented reason to differ. **MAY** means optional. A smaller client must state which capabilities it supports and preserve data it cannot edit.

## 1. Scope And Responsibilities

NovaNet publishes a single author's website. A thread is a sequence of that author's posts. Clients MUST describe adding a thread member as a follow-up or continuation, without suggesting that website readers can submit replies. There is no reader account, comment service, or per-post author field.

The website consumes static files on any host that can serve them. Clients are responsible for authoring, validation, media preparation, link metadata, syntax tokens, HTML metadata, and both generated feeds. Assume there is no GitHub Action, hosting build step, or server-side generation: all required files MUST be prepared before the client considers an operation complete. NovaNet has no posting API, database, or application server.

Authentication, repository selection, branches, commits, uploads, remote synchronisation, and deployment monitoring are outside scope. A client MAY add those capabilities, but an application that only edits or exports a complete local set of site files can meet this specification.

| File or location | Role |
| --- | --- |
| `posts.json` | Canonical ordered array of posts. |
| `config.json` | Production site settings. |
| `VERSION` | NovaNet implementation version, stored as a plain version string. |
| `assets/` | Site images, videos, posters, link-preview images, profile assets, and icons. |
| `feeds/rss.xml`, `feeds/feed.json` | Generated feeds, never the source for editing posts. |
| `index.html` | Site-owned page shell; its marked metadata, font stylesheet, and favicon links are updated from config. |

A full-featured client MUST support all six content-block types, arbitrary mixtures of those blocks, post options, threads, post deletion, and all current configuration sections. A friendly form or an advanced settings editor can expose less common settings; the app does not need a separate control for every theme value.

Clients MUST retain the static deployment model. They MUST NOT require NovaNet to adopt a CMS, npm build, snippet manifest, asset-stamping process, or server-side publishing service. A client can use its own libraries and processing tools without adding them to the website repository.

The repository's `site/` folder is the complete deployable website. Every file path in this specification is relative to that website root: for example, repository `site/posts.json` is website `posts.json`. Clients opening a repository MUST select `site/`; clients opening an exported website work directly with its root. Deployment MUST include the contents of the website folder, not the surrounding repository's guides, tools, or demos.

A fresh fork includes a working shell, initial config, empty posts and feeds, personal profile/favicon placeholders, shared code, icons, and `VERSION`. No starter-copy operation or path rewrite is required. Clients MUST preserve existing files and apply personal settings to the selected website, preparing managed metadata and feeds for its public URL before treating setup as complete. They MUST NOT overwrite files with examples just because posts are empty or the URL is still a placeholder. Importing demo posts is an explicit optional operation.

Upstream keeps the initial personal files fixed after release so fork updates do not conflict with ordinary posting or configuration. Examples evolve in `demo/`, which is outside the published website. Clients MUST NOT edit demo files unless that directory was explicitly selected as the example being edited. New personal assets SHOULD use `assets/site/`; existing valid paths outside shared assets remain supported. Clients MUST NOT overwrite `assets/openmoji/` during ordinary post/config edits.

Creating a separate website or complete export MUST include its shell, renderer, stylesheet, `VERSION`, referenced assets and shared icons when used, config, posts, and prepared feeds. A client MAY copy the release's `site/` contents for explicit new-site creation; existing sites MUST NOT be reinitialised when opened. Authentication and publishing remain optional integrations outside this file contract.

## 2. Opening A Site's Files

Clients MUST work with a chosen website root directory or equivalent complete set of site files. The files may come from a local folder, an imported archive, or another file source. How files are obtained is outside scope. Clients MUST NOT assume a Git repository, a particular hosting service, or a fixed public URL.

Before editing, clients MUST load the site's current `posts.json` and `config.json` and check that they are a JSON array and object respectively. They MUST retain a baseline of the loaded data so edits can preserve unrelated content. An empty post array is valid. Missing or unreadable files MUST produce a useful error rather than silently replacing a site with starter data. Creating a new site is a separate, explicit operation.

Clients MUST read `site.url` as the intended public base URL for generated links, including any site subpath. A temporary local preview address MUST NOT silently replace it. Private drafts and app-specific working state MUST remain outside the completed site files.

Clients MAY edit in place or produce an export. A complete export MUST retain the existing page shell, renderer, stylesheet, and referenced assets as well as the changed files. A changes-only export MUST identify the baseline site it applies to and cannot be described as a standalone previewable site.

Clients SHOULD read `VERSION` to identify the site's implementation and state which NovaNet releases they support. They MUST preserve that file during ordinary post/config edits and exports: editing content is not an implementation upgrade. A missing `VERSION` means an unversioned site, not the latest release; clients MUST NOT silently assign it their own supported version. Before `1.0.0`, a new minor release may change contracts, so compatibility with future releases must not be assumed. Client apps have their own release numbers, independent of the NovaNet versions they support.

## 3. Post Data Contract

`posts.json` MUST be UTF-8 JSON containing one array of post objects. There are no comments, trailing commas, or alternate legacy post shapes.

| Field | Type | Authoring rule |
| --- | --- | --- |
| `id` | Required string | Non-empty, unique across the array, case-sensitive, and stable after the first completed save. |
| `date` | Required string | A real calendar date in `YYYY-MM-DD` format. |
| `content` | Required array | One or more supported content blocks, in intended reading order. |
| `emoji` | Optional string | A Unicode emoji, including a joined or skin-tone sequence; omit it for no icon. |
| `parentId` | Optional string | Exact ID of another existing post; omit it for a standalone post. |
| `pinned` | Optional boolean | `true` pins the post's entire thread; omitted or `false` leaves this member unpinned. |
| `previewImages` | Optional string | `none`, `first`, or `all`; omit for automatic behaviour. |
| `previewCode` | Optional string | `none` or `single`; omit for the default `single` policy. |

Clients MUST generate collision-resistant IDs and check them against the current site data. URL-safe IDs such as UUIDs or readable unique slugs are recommended. Do not derive an ID from editable text or change it when editing a post. Dates are calendar dates, not timestamps; clients SHOULD default new posts to the author's local date and allow changing it.

The array supplies the display order. Clients MUST preserve the relative order of untouched posts. A new standalone post SHOULD be inserted at the top. A new follow-up SHOULD also be inserted at the top, retaining every existing member; this brings its thread forward through grouping. Editing text or changing a date MUST NOT silently reorder a post. Reordering MUST be an explicit action and MUST operate on source order, not a list reconstructed from the pinned or filtered website view.

Clients MUST preserve unknown fields on retained posts and blocks. If a client encounters an unknown block type, it MUST retain it unchanged or prevent saving an edit that would discard it. Validation errors in existing data MUST be explained; clients MUST NOT silently fix unrelated content or replace the whole array with only the posts they understand.

The site accepts `previewCode: false` as an alias for `none` and recognises preview strings without regard to case. Clients SHOULD write the canonical lowercase strings and preserve existing equivalent values unless changing that setting. Client validation is intentionally stricter than the renderer's defensive fallbacks: authoring MUST reject wrong field types, duplicate IDs, invalid dates, and empty required content.

## 4. Content Blocks

Every block MUST have the exact `type` below. Required text and source fields MUST be strings and contain meaningful content. Optional fields, when present, MUST use the listed types. Repeating a type is supported: a post can contain several paragraphs, quotes, snippets, images, videos, or links.

| `type` | Required fields | Optional fields | Client editing requirements |
| --- | --- | --- | --- |
| `paragraph` | `text`: string | None | Edit literal text and supported inline Markdown. |
| `quote` | `text`: string | None | Edit literal text and supported inline Markdown; retain quote styling. |
| `code` | `code`: string | `language`: string, `label`: string, `tokens`: array | Preserve source exactly; update or remove highlighting when source or language changes. |
| `image` | `src`: string | `alt`: string | Add or replace the image and edit its alternative text. |
| `video` | `src`: string | `poster`: string, `alt`: string, `typeHint`: string | Add or replace video, prepare its poster, and update its format metadata. |
| `link` | `url`: string | `title`: string, `description`: string, `site`: string, `image`: string | Edit destination and preview metadata, with optional metadata fetching. |

Clients MUST allow adding, removing, and reordering blocks within a post without losing the remaining blocks or their metadata. Removing a block only changes that post's content; asset deletion follows section 7. A media-only, code-only, quote-only, or link-only post is valid. Clients MUST NOT invent a post title, a separate gallery post schema, or parallel text/media arrays.

### 4.1 Paragraphs And Quotes

Supported formatting is `[label](https://example.com)`, `*emphasis*`, `_emphasis_`, and inline code in backticks. A newline is stored as an actual newline in the string and serialised as `\n` in JSON. Literal backslashes, quotes, and other characters MUST be escaped by a JSON serializer, not by manually building JSON strings.

Inline link destinations accepted by NovaNet are `http://`, `https://`, `mailto:`, a single-leading-slash path such as `/about`, and a fragment such as `#section`. Protocol-relative `//example.com`, `javascript:`, and `data:` links are not accepted. The lightweight parser is not full Markdown: it does not interpret headings, bold text, lists, arbitrary HTML, or nested parentheses in link URLs. Clients SHOULD use absolute HTTPS URLs for portable links, especially on sites hosted below a repository path.

Clients MUST store literal source text, not rendered HTML or pre-escaped entities. A rich editor MUST only offer formatting it can faithfully encode in this format. Quote attribution can be written in the text or another paragraph; there is no separate attribution field.

#### 4.1.1 Inline Markdown Parsing

This section defines the existing lightweight parser, including its delimiter limitations. Clients MUST use these rules for generated feed content and any independently implemented preview of paragraph or quote text. The website also uses this inline parser for `profile.bio`. A general Markdown library's defaults or independent regular-expression substitutions do not define equivalent behaviour.

Parse the literal source from left to right. At each position, attempt the following operations in order: a backslash escape, a code span at a backtick, a link at `[`, then emphasis at `*` or `_`. A successful operation consumes its entire source range. Otherwise, append only the current character to ordinary text and advance one character; later characters are still parsed normally. Failed constructs MUST NOT be discarded or treated as an opaque range. For example, `[*word*](javascript:x)` becomes `[<em>word</em>](javascript:x)`.

Ordinary text MUST be HTML-escaped. Literal HTML and existing entity spellings are text, not input HTML: `<b>&amp;</b>` becomes `&lt;b&gt;&amp;amp;&lt;/b&gt;`. Attribute values MUST also be escaped, including quotes. The browser escapes `&`, `<`, `>`, `"`, and `'` as `&amp;`, `&lt;`, `&gt;`, `&quot;`, and `&#39;`; equivalent safe entity spellings are acceptable, and quotes may remain literal in text nodes as in the current feed generator. Emoji substitution is a separate website display feature, not Markdown syntax; feeds retain Unicode emoji.

For these rules, **word character** means only ASCII `A`–`Z`, `a`–`z`, or `0`–`9`. Underscores and non-ASCII letters are not word characters. **Whitespace** and **trim** follow the browser's ECMAScript `\s` and `String.trim()` character set: U+0009–U+000D, U+0020, U+00A0, U+1680, U+2000–U+200A, U+2028, U+2029, U+202F, U+205F, U+3000, and U+FEFF. Trim removes these characters only at the beginning and end. Clients MUST NOT substitute their platform's broader or narrower whitespace or word-character definitions.

| Construct | Required parsing behaviour |
| --- | --- |
| Backslash escape | The precise escapable set is `*`, `_`, `\`, `[`, `]`, `(`, `)`, and U+0060 (backtick). When followed by one of these, consume the pair and append the second character as literal text, without reconsidering it as a delimiter. Before any other character, or at end of input, retain the backslash. There is no backslash-newline continuation. |
| Inline code | An unescaped opening backtick consumes through the **first** subsequent backtick. Backslashes do not protect that closing backtick. Escape the enclosed text and emit `<code>…</code>` without interpreting escapes, emphasis, links, or emoji inside it. Preserve enclosed whitespace, including newlines; an empty span is valid. Runs of backticks have no special meaning and are processed as single delimiters. Without a closing backtick, the opening one is literal and scanning continues. |
| Link boundaries | At an unescaped `[`, find the **first** subsequent `]`, even if preceded by a backslash or inside code. It must be immediately followed by `(`, with no intervening whitespace. Then find the **first** subsequent `)`, also regardless of preceding backslashes. No balanced-bracket or balanced-parenthesis search is performed. Nested parentheses in destinations are not supported; an opening `(` is retained in the destination and the first `)` closes it. |
| Link acceptance | The raw label between `[` and `]` must be non-empty; a whitespace-only label is accepted and is not trimmed. Trim the raw destination before checking its prefix, without regard to case: `http://`, `https://`, `mailto:`, `/` not followed by another `/`, or `#`. This is a prefix check, not full URL validation: for example, `https://` and `#` pass. Empty destinations, ordinary relative paths, protocol-relative URLs, and other schemes fail. Do not unescape, entity-decode, percent-decode, or otherwise rewrite the destination before this check. |
| Link rendering | Recursively parse the raw label with these same inline rules. The destination keeps its backslashes and other literal characters after trimming, then receives HTML attribute escaping. Emit `<a href="…">…</a>`; HTTP/HTTPS destinations additionally have `target="_blank" rel="noopener noreferrer"`. Browser output retains the trimmed destination; feed output resolves leading-slash paths against the configured public base URL as specified in section 9.3. |
| Opening emphasis | An unescaped `*` or `_` can open only when a next character exists and is not whitespace. Additionally, `_` cannot open immediately after a word character. `*` has no word-boundary restriction. |
| Closing emphasis | Search forward for the **same single marker**, choosing the first candidate for which the enclosed source is non-empty after trimming, the immediately preceding source character is neither whitespace nor a backslash, and, for `_` only, the following character is not a word character. End of input satisfies that last boundary condition. Skip ineligible candidates and continue searching. The backslash check considers only the immediately preceding character, regardless of the number of consecutive backslashes. |
| Emphasis rendering | Recursively parse the enclosed raw source and emit `<em>…</em>`. Do not trim that source before rendering. The outer closing-marker search operates on raw text: it does not skip code spans, links, or inner emphasis and does not balance nested markers. |

Recursive rendering supports nesting when those raw boundary searches permit it, such as `*outer _inner_ outer*` producing `<em>outer <em>inner</em> outer</em>`. There is no separate strong-emphasis syntax or CommonMark delimiter algorithm. Same-marker nesting and doubled markers follow the first-eligible-close rule: `*outer *inner* outer*` produces `<em>outer *inner</em> outer*`, and `**bold**` produces `<em>*bold</em>*`. A marker inside apparent code or a link label can close an outer emphasis span before that inner construct is parsed. Clients MUST preserve these outcomes rather than infer the author's intended nesting.

The inline stage preserves line endings. For paragraph and quote blocks, the browser subsequently replaces each LF or CRLF with `<br>`; the feed generator uses `<br>` followed by a formatting newline and indentation. A lone CR is retained. This conversion happens after inline rendering, including within inline code. Profile bios use the inline stage without this paragraph line-break conversion. Clients MUST preserve source strings on save regardless of their rendered output.

#### 4.1.2 Inline Markdown Conformance Fixtures

The shared source/output table is [fixtures/inline-markdown.json](fixtures/inline-markdown.json). It is a normative set of examples of section 4.1.1, intended for both website and independently implemented client parsers; it is data, not an automated test suite or a client runtime dependency. Clients MUST verify their Markdown generation and any independent Markdown preview parser against these cases for the NovaNet releases they support.

Each case has a stable `id`, a literal JSON `source` string, and expected inline `html`. Decode JSON escapes once before parsing: `\\` in the fixture encodes one source backslash, and `\n` encodes an actual LF. Expected fragments omit paragraph/quote wrappers and the later line-break conversion. Website checks disable OpenMoji substitution. Feed checks use the fixture's `feedBaseUrl`, comparing against `feedHtml` when present and otherwise `html`; overrides account for leading-slash link resolution. Safe equivalent HTML escaping and attribute serialisation are acceptable, but text, whitespace, element nesting, link destinations, and link attributes MUST agree. Tests MUST NOT let a browser repair malformed nesting before comparison, since that can conceal parsing differences.

The Python helper uses the explicit whitespace character set from section 4.1.1 instead of Python's default `isspace()` and `strip()` rules. Fixtures for U+0085 and U+FEFF cover the difference between these definitions so website and feed parsing remain consistent.

Representative cases below use a code fence so backticks, backslashes, and literal HTML remain visible; the JSON file contains the complete table.

```text
Source                       Expected inline HTML
word_with_underscores         word_with_underscores
word*inside*word              word<em>inside</em>word
* leading*                   * leading*
*trailing *                  *trailing *
*one\* two*                   <em>one* two</em>
\q                           \q
`a\*b`                       <code>a\*b</code>
``                           <code></code>
[a\](#x)                     <a href="#x">a\</a>
[x](#a\)tail)                 <a href="#a\">x</a>tail)
[x](#a(b)c)                   <a href="#a(b">x</a>c)
[x](  #section  )            <a href="#section">x</a>
[*label*](#x)                 <a href="#x"><em>label</em></a>
[*label*](javascript:x)       [<em>label</em>](javascript:x)
**bold**                     <em>*bold</em>*
```

### 4.2 Code And Syntax Highlighting

`code` is always the canonical plain source. Clients MUST preserve spaces, tabs, blank lines, and line endings, and MUST NOT HTML-escape or reformat code while saving it. Language is independent of highlighting: any language can be stored as plain code. Clients SHOULD write an explicit language identifier because the current renderer defaults an omitted or empty language to `swift`. `label` overrides the displayed language label; it does not select a highlighter.

Full-featured clients MUST offer syntax highlighting for their advertised language set and a plain-code option for any language. Highlighter selection and processing belong entirely in the client or an external authoring tool. Each client MUST document its supported languages and highlighter choice. Unsupported languages or failed highlighting MUST still permit completing the operation with unchanged plain source and `tokens` omitted.

When supplied, `tokens` MUST be a non-empty array of objects with literal string `text` and an optional `type`. The exact case-sensitive type allowlist is:

| Type | Intended use when mapping a highlighter's output |
| --- | --- |
| `keyword` | Language keywords. |
| `call` | Function or method calls. |
| `property` | Properties or members. |
| `type` | Type names. |
| `string` | String literals. |
| `number` | Numeric literals. |
| `comment` | Comments. |
| `dotAccess` | Access expressions distinguished by the source highlighter. |
| `preprocessing` | Preprocessor or directive tokens. |

There is no required one-to-one mapping for every grammar. Clients MUST map only categories they can represent and leave other segments untyped. Untyped segments omit `type`; an empty string, `null`, or a made-up type is invalid.

Concatenating all token `text` MUST equal `code` exactly. Include every space and newline. On source or language edits, clients MUST regenerate tokens or remove them before saving a completed change. Never retain tokens that happen to match unchanged text but came from a different selected language without rechecking highlighting. Clients MUST store tokens inside their own code block, with no HTML output, CSS declarations, post/index lookup, or separate manifest.

NovaNet validates tokens and escapes their text. Missing, empty, malformed, unsupported, or stale tokens make the entire snippet display as plain code. Multiple snippets are validated independently. Feed HTML uses the same safe spans, although a feed reader may not apply their colours. The website supplies overflow scrolling and its wrap toggle; there is no saved wrapping option.

### 4.3 Images And Galleries

Clients MUST support multiple image blocks and preserve their order. A gallery is derived from those blocks, not a separate content type. Clients SHOULD offer alternative-text editing and prompt for a useful description. An explicit empty `alt` is appropriate when the owner intends an image to be decorative.

Clients MUST copy selected local images into the site's assets and write their site-relative paths in `src`. They SHOULD prepare browser-compatible formats and sensible file sizes, preserving animation when the owner chooses an animated image. A device-only image format MUST be converted or rejected with an explanation before completing the operation. Any resizing, orientation correction, or metadata removal happens in the client; NovaNet does not process images.

Replacing an image MUST update its path and give the owner a chance to revise its `alt`. Clients SHOULD offer control over whether location metadata is retained. They MUST NOT rely on the website to correct image orientation or protect private metadata.

### 4.4 Videos And Posters

Clients MUST copy the playable video into the site's assets and SHOULD create a representative poster image. The owner MUST be able to choose or replace the poster and edit `alt`. If poster preparation fails, the client MUST explain that the feed will show a generic Video placeholder and allow intentionally saving the completed post without a poster.

`poster` is a site-relative image path or an absolute HTTP/HTTPS URL. `typeHint`, when supplied, MUST be a MIME type matching the actual video, such as `video/mp4`. The current renderer infers `.webm` as `video/webm`, `.mov` as `video/quicktime`, and other extensions as `video/mp4` when no hint is provided. Query strings and unusual formats make an explicit hint particularly useful. File-extension recognition does not guarantee that a browser can decode its codecs.

Clients MUST prepare or verify playback in their documented target browsers and SHOULD offer conversion when imported video is unsuitable. The website does not transcode. On replacement, clients MUST regenerate or deliberately retain the poster and update the MIME hint. A stale poster MUST NOT be silently carried over to an unrelated video.

The feed uses a poster or placeholder; the detail view has video controls. `alt` describes the preview and supplies the video link's text in feeds; it is not a caption or transcript track. Caption-track data is not currently supported by the post contract.

### 4.5 Links And Preview Metadata

For link blocks, clients MUST require an absolute HTTP or HTTPS URL with a hostname. Unlike inline Markdown links, the current card renderer expects an absolute URL and is not designed for `mailto:` or relative paths.

Clients MUST allow editing `title`, `description`, `site`, and `image`. These are plain strings, not HTML. They SHOULD fetch preview metadata outside NovaNet and let the owner correct it. A link MUST remain publishable with just `url` when metadata is unavailable. NovaNet falls back to the URL for the title and its hostname for the site label, and performs no browser-side preview fetch.

When the URL changes, clients MUST refresh derived metadata or explicitly ask whether to retain the owner's existing preview; they MUST NOT silently keep a preview for the old destination. Automatically fetched metadata MUST be treated as untrusted text, and missing or unsuitable preview images MUST not prevent saving the link.

Clients SHOULD download selected preview images into the site's assets for reliable hosting; an absolute HTTPS image URL is also supported. Any fetched image must follow the same media preparation and file-output rules as other images. Feed output currently represents a link block as a text link, without its rich preview card.

## 5. Threads, Pinning, And Feed Previews

Clients MUST allow creating a follow-up to an existing post, including another follow-up. They MUST save each member as its own object with its own stable ID, date, content, and optional emoji, using only `parentId`. They MUST reject self-parenting, missing parents on new or edited relationships, and cycles, including cycles caused by moving a parent beneath its descendant.

Clients MUST show enough thread context to make the selected parent clear. Detaching a member removes `parentId`; its descendants remain attached to it. Reparenting MUST be explicit. It can change thread membership, feed position, filtering, and pinning.

The website groups threads before filtering and pagination. A thread counts as one of 20 feed items. Any member's emoji can match a filter, and any pinned member pins the entire thread. The root appears first; other members are ordered by depth, then source order among peers, not by date. Group position derives from the first encountered member after pinned-post promotion. Details show the complete thread; feeds retain separate entries and related-post links. Missing parents leave posts as roots, and cycles display as standalone posts; these are defensive fallbacks, not valid relationships for clients to create.

Clients MUST expose pinning and preview options per post. A thread-level unpin control MUST clear `pinned` on every pinned member; changing only the root does not necessarily unpin the thread.

| Option | Website behaviour |
| --- | --- |
| Omitted `previewImages` | A gallery for multiple images with only images and at most one paragraph or quote; otherwise the first image. |
| `previewImages: "none"` | Hide image blocks in the website feed preview. |
| `previewImages: "first"` | Preview the first image. |
| `previewImages: "all"` | Preview images as a gallery, up to four tiles with an extra-image count. |
| Omitted `previewCode` or `"single"` | Include a snippet in abbreviated previews when there is exactly one code block. |
| `previewCode: "none"` | Hide code blocks in website feed previews. |

These policies are per member, do not hide link-preview images or video posters, and do not shorten detail or feed output. NovaNet also derives text and mixed-content previews from block composition. Clients MUST NOT discard full content to produce a preview. A preview feature SHOULD use the actual shared renderer; a separate approximation MUST make clear that the deployed site can differ. There is no supported field for a custom excerpt, text-length limit, or saved card colour.

## 6. Creating, Editing, And Deleting Posts

### 6.1 Create

Clients MUST keep an unfinished draft outside the completed site's `posts.json`, collect required fields, prepare assets and enrichment, and validate the candidate array before saving. A draft can be empty while being edited; a completed post cannot. Clients SHOULD show a preview and allow completing a post without optional link metadata or syntax highlighting. Completion includes the generated files in section 9, not just inserting the post object.

New IDs MUST be assigned once and reused across retries. A retry after a failed or interrupted save MUST check whether that ID is already present before inserting anything. If the ID exists with different content, treat this as a conflict, not a successful retry.

### 6.2 Edit

Clients MUST load the complete existing object and offer editing of all supported block fields, block order, date, emoji, parent relationship, pinning, and preview options. They MUST retain ID, position, unknown data, and untouched assets by default. Date changes are explicit; the format has no edit timestamp or revision field.

Clients MUST allow cancelling without applying changes, retain a recoverable draft after failure, and explain unsaved changes before discarding them. Enrichment MUST be refreshed only when affected source data changes or the owner requests it; opening and saving an unchanged post MUST NOT rewrite its code, refetch every link, or recompress its media.

### 6.3 Delete

Deletion removes a post object from the array; there is no soft-delete field or tombstone. Clients MUST confirm the selected content and thread impact before deletion. Deleting a post removes its entry and related links from regenerated feeds, but clients MUST NOT promise removal from subscribers' caches or previously downloaded copies.

The following is the default client policy; NovaNet itself performs no deletion operation:

| Operation | Required result |
| --- | --- |
| Delete a standalone post or leaf follow-up | Remove only that object. |
| Delete one member with children | Keep its children. Point each immediate child at the deleted member's surviving parent, or remove their `parentId` when deleting a root. Keep deeper descendants attached to their existing parents. |
| Delete an entire thread | Offer an explicit separate choice and remove the root and all descendants together. |

Clients MUST preview the affected members and apply removal and reparenting in the same completed file update. They MUST NOT leave new dangling parent references. Deleting a root under the single-member policy may split its children into separate threads; the interface MUST explain this before confirmation. A client choosing a different policy MUST require an explicit choice and preserve valid relationships, rather than relying on missing-parent rendering. Both feeds MUST reflect the removal and revised related-post links before deletion is complete.

Clients SHOULD offer restoring a deleted post from a local backup or saved file version, retaining its original ID. Restoration MUST check for an ID conflict and for changed parent relationships. Routine deletion MUST NOT automatically prune media.

## 7. Assets And Paths

Client-managed media SHOULD live under `assets/posts/`, `assets/link-previews/`, or another clearly owned folder inside `assets/`. File names MUST be unique within the site and safe for URLs. Clients SHOULD use simple ASCII names and a new path for replacement media, avoiding stale cached files without adding cache-busting parameters or a website stamping process.

Stored local paths MUST be relative to the website root, such as `assets/posts/walk-photo.jpg`, use forward slashes, and resolve inside the selected site directory. Do not store device file paths, `file:`, temporary object/blob URLs, parent-directory traversal, or leading-slash media paths in completed data. Relative paths retain compatibility with sites hosted below a site subpath. Existing absolute HTTP/HTTPS media URLs MUST be preserved; clients SHOULD use HTTPS for new remote references.

Clients MUST verify that local assets referenced by known post fields, config, and managed HTML links exist in the resulting site files. They MUST copy new media into that file set and retain the existing assets needed by the page shell, stylesheet, renderer, and optional OpenMoji artwork. Completed JSON, generated files, and assets MUST form a coherent snapshot; a JSON-only edit that still requires copying media or regenerating files is not complete.

Editing or deleting a post, replacing a profile photo, or removing a preview image MUST NOT delete the old file by default. Media may be shared by other posts, config, HTML, or custom pages. An optional cleanup feature MUST check all relevant references, show the proposed removals, and require explicit approval. The repository's unused-media audit remains a separate deferred task.

## 8. Configuration Editing

### 8.1 Save And Reset Behaviour

Clients MUST edit the site's real `config.json`, preserving unknown settings and untouched sections. They MUST apply changes to individual keys in the current object rather than replacing it with a starter config or the browser's expanded defaults. Config MUST remain a JSON object; nested sections MUST be objects and list settings MUST be arrays. Clients MUST reject `null` or wrong types where the renderer expects these structures.

The browser recursively merges missing object keys with defaults in `script.js`; supplied arrays replace the entire default array. Clients MUST retain profile-link and post-colour order. A reset control MUST distinguish removing an override from assigning an empty value. Defaults can change with NovaNet updates, so clients SHOULD preview resets against the site's own renderer.

Generated metadata and feeds use the saved config and the fallbacks in section 9, not the browser's merged defaults. Clients MUST NOT assume that filling a setting in a runtime preview updates the saved page header or feeds. Clients MUST update those static files themselves before treating a config change as complete.

Configuration changes are site-wide. Clients MUST preview the changes where practical and explain effects such as changing identity on existing posts, changing feed URLs, or disabling emoji artwork. Saving appearance changes MUST NOT modify post content or per-post options.

### 8.2 Site, Profile, And Assets

| Setting | Type and client requirements |
| --- | --- |
| `site.title` | String; title for the browser and generated feeds. |
| `site.description` | String; page description and feed description. The generator falls back to bio when empty. |
| `site.url` | Absolute HTTP/HTTPS public site URL, including a deployment subpath if present; no query or fragment. Changing it changes generated entry URLs/IDs. Updating config does not set up DNS or change the hosting destination. |
| `site.language` | Non-empty language-tag string, such as `en-IE`; used by HTML and feeds. |
| `profile.name` | String; author name in feeds, falling back to handle. |
| `profile.handle` | String; sidebar heading and post attribution, falling back to name when explicitly empty. It is display text, not an account identifier or automatic link. |
| `profile.bio` | String; supports the same lightweight inline Markdown as post text. |
| `profile.photoAlt` | String; alternative text for the profile photo. |
| `profile.location` | String; a displayed label, not geocoding or device location. |
| `profile.links` | Ordered array of objects with non-empty string `label` and `url`, and optional Unicode string `emoji`. Allow HTTP/HTTPS, `mailto:`, or site-relative links such as `feeds/rss.xml`; reject executable or device-only URLs. |
| `assets.profilePhoto` | Site-relative image path or absolute HTTP/HTTPS URL; `""` hides the photo. Omitting it restores the browser's default asset. |
| `assets.favicon32`, `assets.favicon16` | Site-relative or absolute HTTP/HTTPS PNG paths/URLs for 32×32 and 16×16 icons. |
| `assets.appleTouchIcon` | Site-relative touch-icon image path or absolute HTTP/HTTPS URL. |
| `assets.shortcutIcon` | Site-relative shortcut-icon path or absolute HTTP/HTTPS URL, usually an ICO file. |

Clients MUST explain name versus handle and allow using either identity. A name-only configuration MUST explicitly save `profile.handle: ""`: simply removing the key currently restores the browser's `@you` fallback. There is no `kicker` field in the current profile contract.

Profile links MUST be editable, reorderable, and removable without affecting unrelated links. Clients SHOULD allow importing/replacing the profile photo and preparing the favicon variants externally. New assets follow section 7. Empty favicon paths mean no configured icon; generated favicon links do not use the browser's profile-photo fallback.

Links to the website's `feeds/rss.xml` and `feeds/feed.json` appear as text links in the page footer, without their optional emoji. They remain configured in `profile.links`, retaining their labels, destinations, and relative order. The renderer recognises site-relative URLs and absolute URLs for those feeds at the configured public site URL or current preview URL. Other profile links stay in the sidebar alongside the location badge. Clients MUST NOT relocate feed-link data or add duplicate links to reproduce this presentation.

### 8.3 Feature Switches

All values in `features` below MUST be JSON booleans. Turning a feature off MUST retain the related post data so it can be turned on again.

| Field | Effect |
| --- | --- |
| `openmoji` | Use vendored OpenMoji artwork instead of native Unicode emoji. Attribution remains visible when enabled. |
| `postEmoji` | Show or hide post icons. |
| `postHandle` | Show or hide attribution on posts; does not remove the sidebar heading or feed author. |
| `filterByEmoji` | Enable clicking post icons to filter the feed. |
| `postHoverRotation` | Enable post-card hover rotation. |
| `postHoverShadow` | Enable the stronger post-card hover shadow. |

Clients MUST preserve OpenMoji attribution when artwork is enabled. Selecting a standard Unicode emoji does not require downloading a new asset as part of posting; standard artwork is vendored with the website. Clients MUST NOT introduce custom named-icon syntax.

### 8.4 Theme Settings

Clients MUST support editing the following current theme groups. They SHOULD offer simple controls and a preview, while retaining valid CSS strings they cannot express through a colour picker or slider.

| Group | Keys and validation |
| --- | --- |
| `theme.colorScheme` | CSS colour-scheme string; simple controls SHOULD offer `light` and `dark`. This does not automatically select a new colour palette. |
| `theme.fontFamily` | CSS font-family string, including fallback fonts. |
| `theme.fontStylesheet` | Site-relative stylesheet path, absolute HTTP/HTTPS URL, or `""` for no external font stylesheet. Changing a font name alone does not download that font. |
| `theme.colors` — colours | `background`, `backgroundDeep`, `panel`, `profilePanel`, `text`, `muted`, `postText`, `accent`, `line`, `controlBackground`, `controlBackgroundHover`, `controlText`, `mediaOverlayBackground`, `mediaOverlayText`. Values are CSS colour strings, including alpha colours. |
| `theme.colors` — shadows | `shadow`, `postShadow`, `postHoverShadow`. Values are CSS box-shadow strings, including multi-shadow values and `none`. |
| `theme.fontSizes` | `base`, `baseMobile`, `feedLabel`, `profileHeading`, `profileHeadingMobile`, `feedHeading`, `profileBody`, `control`, `small`, `meta`, `badge`, `code`, `postBody`, `postBodyLong`, `postEmoji`, `postEmojiMobile`, `linkPreviewMeta`, `linkPreviewTitle`, `footer`. Values are CSS sizes such as `18px`, `0.85rem`, or `clamp(...)`, stored as strings. |
| `theme.radii` | `card`, `profilePhoto`, `emoji`, `media`, `linkPreview`, `linkPreviewImage`, `control`. Values are CSS border-radius strings; `"0"` gives square corners. |
| `theme.postColors` | Ordered array of non-empty CSS colour strings. One colour gives a uniform card background. An empty array uses the renderer's single fallback colour, currently `#f8d66d`. |

Clients MUST validate new values against their corresponding CSS property instead of accepting only hex colours or numeric sizes. They MUST NOT inject values as arbitrary stylesheet source. Values depending on custom CSS variables MAY need the owner's stylesheet to preview correctly. Some settings, such as `feedHeading`, style optional page markup and may have no visible effect in the current page shell.

The sidebar's `profileHeading` and `profileHeadingMobile` sizes are upper bounds, capped at `2.2rem` by the shared stylesheet. Smaller configured sizes are honoured. An identity without whitespace stays on one line and reduces its font size further when necessary to fit the available width; identities with whitespace may wrap. Clients SHOULD reflect this behaviour in previews and MUST retain the complete identity text.

When the profile card is above the feed on smaller screens, its photo stays on the left and its heading, bio, and details stay on the right, aligned to the top. The photo scales down on narrow screens. Without a profile photo, the text uses the full card width.

Clients SHOULD check readable text/background contrast in previews and show main and small-screen layouts. They MUST NOT promise a per-post colour choice: card colours are selected by the website and remembered per browser session, with related colours derived for follow-ups. The snippet wrap state is also a reader interaction, not a theme or post setting.

### 8.5 Labels

`labels` values MUST be strings. Current keys are `latestPosts`, `backToFeed`, `previousPost`, `nextPost`, `pinned`, `thread`, `threadReplies`, `threadReply`, `wrapCode`, `unwrapCode`, `missingPost`, `emptyFilter`, and `loadError`.

Clients MUST allow editing and resetting these values and preserve Unicode arrows and other text. Labels are escaped plain text, not HTML or Markdown. Empty labels currently fall back to defaults; they are not a supported way to hide controls. Some built-in interface text is not configurable, so clients MUST NOT promise complete localisation through this object alone. The `thread` label also appears in generated related-post links.

### 8.6 Configuration Preview

Clients MAY offer a preview of proposed configuration changes using the site's posts and shared renderer. Unsaved preview settings and temporary preview files MUST remain outside the completed site files. Previewing or cancelling changes MUST NOT overwrite the saved config, page, assets, or feeds. Applying the proposed settings MUST be explicit and complete the normal configuration-save contract in section 9.

The alternate demo is a product example of a different design, not a required personal-site file or a destination for client edits. Clients MUST NOT require a second config or page for configuration previews. If a preview supports font or favicon changes, it SHOULD show those assets from the proposed settings too; runtime theme changes alone do not demonstrate the final static head. Previewing changes is not a completed file update.

## 9. Completing A File Update

### 9.1 Completion Contract

A create, edit, deletion, or configuration change is complete when the client has saved or exported a coherent set of static files that renders the intended result when served over HTTP. Uploading, committing, or verifying a live deployment is not required. An in-app draft or a preview that still depends on app-only data does not meet this completion contract.

Clients MUST perform these steps as part of the operation:

1. Load the current site files and apply only the intended changes, preserving unrelated data.
2. Prepare and copy new assets into the site and finish any selected enrichment.
3. Validate the resulting post/config data, thread relationships, and known local asset references.
4. Generate both feeds from the resulting production posts and config, and synchronise the config-managed HTML head.
5. Save or export the source files, generated output, and assets together. Do not mark a partially written result as complete.
6. Report completion only after these outputs are ready for an ordinary static preview or publication, with no further generator, Action, or host processing needed.

| Change | Required file results |
| --- | --- |
| Create, edit, reorder, or delete posts | Updated `posts.json`, required new assets, and both regenerated feeds. The main HTML head must still match the current config. |
| Edit production config | Updated `config.json`, required new assets, synchronised `index.html` head, and both regenerated feeds. |

Clients MUST own the metadata and feed generation below. They MUST NOT depend on `scripts/update-site.py`, GitHub Actions, Python being installed, or a hosting build. A client MAY use a shared library or its own equivalent implementation. The current script is a temporary reference for parity checks; the file contracts below remain required after that script is removed.

Clients SHOULD stage the output before replacing an existing site so generation or file-write failures leave a recoverable last complete version. They MUST retain recoverable edits and explain a failed or incomplete operation instead of reporting success. Built-in preview serving is optional, but the output MUST be usable with an ordinary HTTP static-file server: opening `index.html` directly as a `file:` URL is not a valid preview because the renderer fetches JSON.

### 9.2 Managed HTML Head

`index.html` belongs to the site. Keep one each of the renderer's `#profile`, `#posts`, and `#site-footer` mounts, the standard layout classes when retaining its design, and the shared stylesheet/script links. The classic script loads after the mounts. Shared icons are resolved relative to `script.js`, so the demo and sites hosted at subpaths use the same vendored assets. Ordinary client edits MUST NOT change these shell bindings.

Clients MUST update the existing `index.html`, preserving customised markup, attributes, body content, and unrecognised head elements. They MUST NOT replace the entire page with a bundled starter template. Updates MUST target the existing managed elements; a customised page missing a required target MUST produce a clear error or an explicit repair choice rather than silently remaining out of sync.

Optional changes to NovaNet's example HTML need not be adopted. Required shell-contract changes are breaking releases with explicit migration instructions; product upgrades are outside ordinary post/config editing. Clients MUST NOT silently apply a new example shell or assume that a synced `VERSION` means every required site migration is complete.

| Managed element | Value from saved production config |
| --- | --- |
| `<html lang>` | `site.language`, falling back to `en`. Preserve other attributes. |
| `<title>` | `site.title`, falling back to `Personal Website`. |
| `<meta name="description">` | `site.description`, falling back to an empty string. |
| `<meta name="theme-color">` | `theme.colors.backgroundDeep`, then `background`, then `#ffffff`. |
| RSS alternate-link title | Site title followed by ` RSS`. Keep its feed path. |
| JSON Feed alternate-link title | Site title followed by ` JSON Feed`. Keep its feed path. |
| `<link data-config-font>` stylesheet href | `theme.fontStylesheet`, or `data:text/css,` when empty or absent. |
| `<link data-config-favicon="favicon32">` href | `assets.favicon32`, or an empty string. |
| `<link data-config-favicon="favicon16">` href | `assets.favicon16`, or an empty string. |
| `<link data-config-favicon="appleTouchIcon">` href | `assets.appleTouchIcon`, or an empty string. |
| `<link data-config-favicon="shortcutIcon">` href | `assets.shortcutIcon`, or an empty string. |

Clients MUST escape generated text and attribute values for their HTML context. Runtime JSON configuration still controls the profile, theme values, and feature flags; it does not replace these required static head updates.

### 9.3 Shared Feed Values And Content

Clients MUST generate feeds from the complete resulting `posts.json` array, in source order, without website pagination, filtering, or pin promotion. Every post, including every thread member, remains a separate entry. No titles are invented for entries. A valid empty array produces valid empty feeds.

Shared metadata comes from the saved production config:

| Value | Rule |
| --- | --- |
| Site title | `site.title`, otherwise `Personal Website`. |
| Author name | `profile.name`, then `profile.handle`, then `Author`. |
| Base URL | `site.url` with trailing slashes removed; MUST be the intended valid public HTTP/HTTPS URL, including any subpath. |
| Feed description | `site.description`, then `profile.bio`, then an empty string. |
| Language | `site.language`, otherwise `en`. |
| Related-post label | `labels.thread`, otherwise `Thread`. |

Each entry URL is `{base URL}/index.html?post={encoded ID}`. To retain existing entry IDs, clients MUST encode the ID using UTF-8 form query encoding: ASCII letters, digits, `-`, `.`, `_`, and `~` remain literal; spaces become `+`; other bytes use uppercase `%HH` escapes. Use the same URL as the entry's stable identifier. Local media paths and leading-slash inline Markdown links in feed content resolve against the base URL with a trailing slash, including its configured site subpath. Absolute HTTP/HTTPS media URLs remain absolute. `mailto:` and fragment inline links retain their destinations. Clients MUST NOT rewrite these canonical links to the local preview address.

Feed content is an HTML `<article>` containing the full supported content blocks in source order, followed by links to the other valid members of its thread in source order:

| Block | Feed representation |
| --- | --- |
| `paragraph` | `<p>` containing safe inline Markdown and line breaks. |
| `quote` | `<blockquote>` containing safe inline Markdown and line breaks. |
| `code` | `<pre><code>` with a `language-...` class, literal escaped source, and only valid allowlisted token spans. Omitted/empty language defaults to `swift`, as in the renderer. |
| `image` | An image inside a paragraph, with absolute `src` and escaped `alt`. |
| `video` | A paragraph with a link to the absolute video URL; text is `alt` or `Video`. No embedded player or poster is required in feeds. |
| `link` | A paragraph with a link to `url`; text is `title` or the URL. Rich preview metadata is not embedded in feeds. |

Related-post links use the same parent graph and missing-parent/cycle handling as the website. They exclude the current entry, use each related post's entry URL and summary as link text, and are labelled with the configured thread label. Single-member groups have no related-post paragraph. Preview options do not remove feed content.

An entry summary is the literal text of its first paragraph or quote when non-empty; otherwise its first image's `alt` or `Photo post`; otherwise its first video's `alt` or `Video post`; otherwise `Post by {author name}`. Summaries do not invent a title or strip Markdown from source text.

Clients MUST apply the inline Markdown parsing rules and conformance fixtures in sections 4.1.1–4.1.2, along with the same HTML escaping, token validation, and plain-code fallback as the website. Feed HTML must not contain externally supplied highlighting or preview HTML. RSS/XML must remain well formed even when source text contains XML characters or a CDATA terminator. Equivalent escaping and serialisation are acceptable; formatting whitespace between blocks or quote style need not be byte-identical across implementations. Whitespace in source text follows section 4.1.1.

### 9.4 RSS And JSON Feed Files

`feeds/rss.xml` MUST be valid UTF-8 RSS 2.0 with the Atom, Content, and Dublin Core namespaces used for the following fields:

| Scope | Required fields |
| --- | --- |
| Channel | `title`, `link` (base URL), `description`, `dc:creator` (author name), `language`, `lastBuildDate`, and an `atom:link` to `{base URL}/feeds/rss.xml` with `rel="self"` and `type="application/rss+xml"`. |
| Item | `link`, `guid` equal to the entry URL with `isPermaLink="true"`, `pubDate`, `dc:creator`, `description` containing the escaped summary, and `content:encoded` containing the full generated HTML. No item title. |

Namespace URIs are `http://www.w3.org/2005/Atom`, `http://purl.org/rss/1.0/modules/content/`, and `http://purl.org/dc/elements/1.1/`. `pubDate` is the post's date at noon UTC, formatted as an RSS date using GMT. To preserve current behaviour, `lastBuildDate` uses the first source post's date at noon UTC, or the current UTC calendar date at noon when there are no posts; it is not an edit timestamp or the maximum post date.

`feeds/feed.json` MUST be valid UTF-8 JSON Feed 1.1:

| Scope | Required fields |
| --- | --- |
| Feed | `version: "https://jsonfeed.org/version/1.1"`, `title`, `home_page_url` (base URL), `feed_url` (`{base URL}/feeds/feed.json`), `description`, `language`, `authors`, and `items`. |
| Author | `{ "name": author name, "url": base URL }`, used in a one-element `authors` array on the feed and each item. |
| Item | `id` and `url` equal to the entry URL, `authors`, `content_html` (the same full HTML used in RSS), `summary`, and `date_published`. No invented title or `date_modified`. |

`date_published` is the post's date at noon UTC in `YYYY-MM-DDT12:00:00Z` form. JSON Feed contains generated HTML rather than embedding original post objects. Clients MUST edit from `posts.json`, not reconstruct editable data from either feed.

### 9.5 Preserving File Changes

For in-place editing, clients MUST check that files being replaced still match the loaded baseline. If another editor changed them, reload and preserve non-overlapping changes or require a choice for overlapping edits. Source changes require regenerating derived files from the final resolved snapshot; feeds generated from a stale snapshot cannot complete an operation. A client exporting to a new folder MUST preserve its source snapshot without overwriting newer input files.

Unchanged edits SHOULD avoid unnecessary rewrites. A stale edit MUST NOT resurrect a removed post or silently delete a newly edited one. Thread changes require rechecking the graph, including new descendants before whole-thread deletion. These are file-preservation requirements, not a requirement to implement repository revisions or remote synchronisation.

## 10. Examples

This array shows all six block types and a separate author follow-up. Asset paths are illustrative: a completed site must include the files. Removing a member never requires converting the remaining posts to another schema.

```json
[
  {
    "id": "walk-follow-up",
    "parentId": "weekend-walk",
    "date": "2026-10-12",
    "emoji": "💬",
    "content": [
      {
        "type": "paragraph",
        "text": "One more update from me: the next walk is already planned."
      }
    ]
  },
  {
    "id": "weekend-walk",
    "date": "2026-10-11",
    "emoji": "🌿",
    "pinned": false,
    "previewImages": "first",
    "previewCode": "none",
    "content": [
      {
        "type": "paragraph",
        "text": "A *lovely* walk by the sea. Here are a few things I brought home."
      },
      {
        "type": "quote",
        "text": "Take the long way home."
      },
      {
        "type": "image",
        "src": "assets/posts/weekend-walk-photo.jpg",
        "alt": "A path winding towards the sea"
      },
      {
        "type": "video",
        "src": "assets/posts/weekend-walk-waves.mp4",
        "poster": "assets/posts/weekend-walk-waves-poster.jpg",
        "alt": "Waves rolling onto the beach",
        "typeHint": "video/mp4"
      },
      {
        "type": "link",
        "url": "https://example.com/walks",
        "title": "More walks to try",
        "description": "A few ideas for another afternoon outdoors.",
        "site": "Example",
        "image": "assets/link-previews/walks.jpg"
      },
      {
        "type": "code",
        "language": "javascript",
        "label": "A tiny counter",
        "code": "const walks = 2;\n",
        "tokens": [
          { "text": "const", "type": "keyword" },
          { "text": " walks = " },
          { "text": "2", "type": "number" },
          { "text": ";\n" }
        ]
      }
    ]
  }
]
```

The following is an example of configuration values an owner might edit, not a replacement for the site's full config. A client merges these intended changes into the existing saved object and preserves the rest.

```json
{
  "site": {
    "title": "Michael's notes",
    "url": "https://example.com/notes",
    "language": "en-IE"
  },
  "profile": {
    "name": "Michael",
    "handle": "",
    "bio": "A few notes from my own corner of the internet."
  },
  "features": {
    "postHandle": false
  },
  "theme": {
    "fontSizes": {
      "code": "0.85rem"
    },
    "radii": {
      "card": "0"
    }
  }
}
```

## 11. Acceptance Criteria For Client Implementations

These are requirements to test when implementing a client. They are not an existing NovaNet test suite.

| Area | Required verification |
| --- | --- |
| Every content type | Create, edit every supported field, reorder, and remove each of the six types, both alone and in mixed posts. Multiple images, videos, links, and snippets retain order and metadata. |
| Text and escaping | Quotes, Unicode, backslashes, multiline text, allowed inline Markdown, and literal HTML survive a save/load cycle. Unsupported markup is not represented as supported formatting. |
| Inline Markdown parity | Generated feed HTML and any independent paragraph/quote preview parser pass the shared fixtures in section 4.1.2, including literal fallback, boundary rules, escaped delimiters, raw closing-marker searches, recursive labels/emphasis, and feed URL resolution. |
| Highlighting | All nine token types and untyped segments render safely; token text exactly reproduces source. Code/language edits regenerate or remove tokens. Unknown languages and failed highlighting remain publishable as plain code. |
| Media | Local paths resolve within the completed site files; replacement uses coherent new references. Missing posters have an explained fallback. Playback is verified for documented browser targets. Shared assets remain after deletion. |
| Links | URL-only cards work, metadata can be corrected, and changed destinations do not retain stale metadata silently. Invalid link-block URLs are rejected. |
| Identity and order | IDs remain stable, dates are valid, source order survives edits, explicit reordering is honoured, and retrying a saved create does not duplicate it. Empty arrays remain valid after deleting the last post. |
| Threads | Root, follow-up, nested follow-up, detach, and reparent operations work. Cycles and missing new parents are rejected. Filters, depth order, grouped pagination, and pinned members match website behaviour. |
| Deletion | Leaf deletion, deleting a member with children, root deletion, and whole-thread deletion follow the declared policy. Confirmation describes splits, related links regenerate, and a stale operation cannot silently delete new work. |
| Previews | Automatic/none/first/all images and single/none code are handled per member, without truncating stored data or full detail/feed output. |
| Config | Every listed section can be edited without dropping unknown keys. Arrays replace in order; name-only identity saves an empty handle; resetting overrides and clearing values have the expected distinct effects. |
| Config effects | Site identity, profile links, assets, all feature flags, CSS strings, labels, mobile layouts, and OpenMoji attribution match the site's renderer. Fonts/favicons/head metadata update before the operation is complete. |
| Configuration preview | If supported, proposed settings render without changing saved site files; cancellation leaves them intact, and applying settings completes the normal config-save contract. |
| File changes | Two editors changing different posts/settings can preserve both changes. Overlapping edits, deletion conflicts, reorder conflicts, and changed thread graphs are detected before replacing files. Derived output uses the final resolved data. |
| Generated feeds | Both formats match section 9 for metadata, entry IDs, dates, summaries, block content, escaping, tokens, related links, and valid empty feeds. Editing config or deleting posts updates all affected output. |
| Managed HTML | Every config-managed head value updates correctly, including fonts and favicons. Unrelated markup and attributes survive. Missing managed targets produce an error or an explicit repair choice. |
| File completion | Asset preparation, generation, and file-write failures retain recoverable edits and cannot report completion with partial output. Retrying a save does not duplicate posts. |
| Static preview | The completed file set displays the intended feed, details, media, and configuration through an ordinary HTTP static-file server, without `update-site.py`, a GitHub Action, a build step, authentication, or deployment. Subpath hosting uses correct media and feed URLs. |
| Preservation | Round trips retain unknown post, block, and config fields; unsupported block types are retained or saving is blocked. Source/config edits leave customised HTML/CSS/JavaScript untouched except authorised generated head changes. |

## 12. Decisions For Client Implementation

The core static file formats above are already supported by NovaNet. Before building a particular client, choose and document its file import/export or in-place editing approach, metadata/feed generation implementation, first supported highlighter/language set, media conversion and size limits, and preview mechanism. Limits are client choices, not invented NovaNet schema restrictions. Generation MUST be implemented by the client or a client library; the future absence of `update-site.py` cannot leave any required output unspecified.

Use the thread-deletion default or document an explicit alternative as permitted in section 6.3. Optional enhancements include richer drafts, undo/history interfaces, and explicit media cleanup. Private working metadata stays outside the completed site files. Any later authentication or publishing features are separate integrations and do not change when these file-editing operations are complete.

The recommended Git-based update workflow is documented in [UPDATING.md](UPDATING.md). Implementing Git sync, product upgrades, or publishing is outside this client specification. Clients MUST retain unknown data and avoid assuming that every website always runs the newest NovaNet version.
