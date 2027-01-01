# NovaNet 1.0.0 Client Application Specification

This document defines file-editing requirements for applications that create, edit, and delete NovaNet posts and edit site configuration. It applies to the companion iOS app and other authoring tools. An operation is complete when the resulting static files are ready to preview or publish; publishing them is optional and outside this specification.

**Version:** `1.0.0`. The data formats and rendering notes describe this release's website behaviour. Requirements for client interfaces, file generation, conflict handling, media preparation, and deletion policies define what conforming clients must implement; they are not claims about an existing app. NovaNet and this specification share a release version; the release tag preserves both together. This document does not introduce a version field in post or config data.

Implementation references are the [browser renderer](site/script.js), [example configuration](demo/config.json), and [alternate demo configuration](demo/config_alternate.json). The current [metadata/feed generator](scripts/update-site.py) is a reference for existing output, not a client dependency: clients take over its responsibilities, and this specification assumes it will be removed in future. Keep this specification aligned when the supported contracts change.

**MUST** means required for a full-featured client. **SHOULD** means recommended unless the client has a documented reason to differ. **MAY** means optional. A smaller client must state which capabilities it supports and preserve data it cannot edit.

## 1. Scope And Responsibilities

NovaNet publishes a single author's website. A thread is a sequence of that author's posts. Clients MUST describe adding a thread member as a follow-up or continuation, without suggesting that website readers can submit replies. There is no reader account, comment service, or per-post author field.

The website consumes static files on any host that can serve them. Clients are responsible for authoring, validation, media preparation, link metadata, syntax tokens, HTML metadata, and both generated feeds. Assume there is no GitHub Action, hosting build step, or server-side generation: all required files MUST be prepared before the client considers an operation complete. NovaNet has no posting API, database, or application server.

Authentication, repository selection, branches, commits, uploads, remote synchronisation, and deployment monitoring are outside scope. A client MAY add those capabilities, but an application that only edits or exports a complete local set of site files can meet this specification.

| File or location | Role |
| --- | --- |
| `posts.json` | Canonical ordered array of posts. |
| `posts-first-page.json`, `posts-index.json`, `posts-data/` | Optional static output for faster post browsing. See [Prepared Post Data](docs/prepared-post-data.md). |
| `pages.json` | Optional ordered array of standalone pages, kept out of the feed. |
| `config.json` | Production site settings. |
| `VERSION` | NovaNet implementation version, stored as a plain version string. |
| `assets/` | Site images, videos, posters, link-preview images, profile assets, and icons. |
| `feeds/rss.xml`, `feeds/feed.json` | Generated feeds, never the source for editing posts. |
| `index.html` | Site-owned page shell; its marked metadata, font stylesheet, and favicon links are updated from config. |

A full-featured client MUST support all six content-block types, arbitrary mixtures of those blocks, post options, threads, post deletion, and all current configuration sections. A friendly form or an advanced settings editor can expose less common settings; the app does not need a separate control for every theme value.

Clients MUST retain the static deployment model. They MUST NOT require NovaNet to adopt a CMS, npm build, snippet manifest, asset-stamping process, or server-side publishing service. A client can use its own libraries and processing tools without adding them to the website repository.

The product repository's `site/` folder is the complete deployable website. The [novanet-template](https://github.com/mbehan/novanet-template) distribution contains those files at its repository root. Every file path in this specification is relative to the selected website root: for example, product `site/posts.json` and template `posts.json` are both website `posts.json`. Clients opening a repository MUST select the directory containing the website files: `site/` in a product checkout or its existing forks, or the repository root in a template checkout. Clients opening an exported website work directly with its root. Deployment MUST include the contents of the website folder, not the product repository's guides, tools, or demos.

A website created from the template or copied from a release includes a working shell, initial config, empty posts and feeds, personal profile/favicon placeholders, shared code, icons, and `VERSION`. Copying the complete `site/` folder is supported without Git history or path rewriting. Repositories created from the template need no additional starter-copy operation. Clients MUST preserve existing files and apply personal settings to the selected website, preparing managed metadata and feeds for its public URL before treating setup as complete. They MUST NOT overwrite files with examples just because posts are empty or the URL is still a placeholder. Importing demo posts is an explicit optional operation.

Upstream normally keeps the initial personal files fixed after release so shared updates remain separate from ordinary posting or configuration. The 0.7.0 starter deliberately adds all fixed base labels for new-site discoverability; existing sites MUST retain their own config and need not add the defaults. Examples evolve in `demo/`, which is outside the published website. Clients MUST NOT edit demo files unless that directory was explicitly selected as the example being edited. New personal assets SHOULD use `assets/site/`; existing valid paths outside shared assets remain supported. Clients MUST NOT overwrite `assets/openmoji/` during ordinary post/config edits.

The standard user setup is to choose **Use this template → Create a new repository** on `novanet-template` on GitHub, then open that website in a client. The new repository is independent of the template's history and uses the [copy-based update process](UPDATING.md#updating-a-template-created-or-copied-website), without a Sync fork relationship. Forking or cloning the main product repository is an advanced/developer option. New-site creation is optional; clients can conform to this specification by working with existing sites only. Clients that offer new-site creation MAY create an independent repository from `novanet-template` and select its repository root, or bundle a copy of a supported NovaNet release's `site/` folder. Neither approach is required. Template generation uses the template's current default-branch files; clients SHOULD read the generated `VERSION` and check compatibility rather than assume a requested tag was selected. Template releases use the same version and tag as their source product release, starting at `v0.4.2`.

Creating a separate website or complete export MUST include its shell, renderer, stylesheet, `VERSION`, referenced assets and shared icons when used, config, posts, and prepared feeds. New-site creation MUST be an explicit operation; existing sites MUST NOT be reinitialised when opened. Authentication and publishing remain optional integrations outside this file contract.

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

### 3.1 Pages

`pages.json` is optional UTF-8 JSON containing one array of page objects. Pages use the content blocks in section 4 and never appear in the post feed, filters, RSS, JSON Feed or prepared post data. [Pages](docs/pages.md) explains the format for site owners. Websites before 1.0.0 do not support pages; clients MUST NOT offer them there.

| Field | Type | Authoring rule |
| --- | --- | --- |
| `id` | Required string | Unique among pages. Starts with a lowercase ASCII letter, followed by lowercase ASCII letters, digits and hyphens. It is the page's public address, `?page=<id>`. |
| `title` | Required string | Non-blank plain text. |
| `content` | Required array | One or more content blocks, with the same rules as a post. |
| `listed` | Optional boolean | `true` shows the page in the profile area's list; omitted or `false` leaves it out. |
| `emoji` | Optional string | A Unicode emoji; omit it for no icon. |
| `date` | Optional string | A real calendar date in `YYYY-MM-DD` format, shown as the date the page was updated; omit it for no date. |

Posts and pages have separate IDs. `parentId`, `pinned`, `previewImages`, `previewCode` and a block's `preview` have no meaning on a page. The array supplies the order of the list. Clients MUST preserve page order, unknown fields and unsupported blocks as they do for posts.

A missing `pages.json` means the website has no pages. Clients MUST create the file when the first page is saved and MUST NOT report its absence as an error. Some hosts answer a missing file with an HTML page, so clients reading a published website SHOULD treat non-JSON content the same way. An unreadable file in the site's own files MUST stop page editing with an explanation rather than being replaced.

Clients that support pages MUST allow creating, editing, deleting and reordering them, and choosing whether each is listed. They MUST explain that an unlisted page is still public. They SHOULD suggest an ID from the title when creating a page and show the resulting address. They MUST NOT change an existing ID when the title changes; changing it MUST be an explicit choice that explains existing links will stop working. Deleting a page MUST be confirmed and follows the asset rules in section 7.

Saving pages changes `pages.json` and any new assets. Feeds, prepared post data and the managed HTML head do not depend on pages and need no regeneration.

## 4. Content Blocks

In detail views, the attribution stays above the opening paragraph or quote and the post emoji aligns with the top of the introduction. The attribution-to-opening-text gap is `0.45rem`. Continuation text uses the longer body text size and the full inner width of the card, including text after the opening paragraph within one saved block. Leading headings stay with the opening paragraph. When a list comes before prose, the entire first list serves as the introduction in the detail view. The same layout applies to thread roots and follow-ups, which use their own text sizes.

Every block MUST have the exact `type` below. Required text and source fields MUST be strings and contain meaningful content. Optional fields, when present, MUST use the listed types. Repeating a type is supported: a post can contain several paragraphs, quotes, snippets, images, videos, or links.

| `type` | Required fields | Optional fields | Client editing requirements |
| --- | --- | --- | --- |
| `paragraph` | `text`: string | None | Edit literal text and supported post Markdown. |
| `quote` | `text`: string | None | Edit literal text and supported inline Markdown; retain quote styling. |
| `code` | `code`: string | `language`: string, `label`: string, `tokens`: array | Preserve source exactly; update or remove highlighting when source or language changes. |
| `image` | `src`: string | `alt`: string, `caption`: string | Add or replace the image and edit its alternative text and caption. |
| `video` | `src`: string | `poster`: string, `alt`: string, `typeHint`: string, `caption`: string | Add or replace video, prepare its poster, and edit its caption and format metadata. |
| `link` | `url`: string | `title`: string, `description`: string, `site`: string, `image`: string | Edit destination and preview metadata, with optional metadata fetching. |

From 1.0.0, any block in a post MAY also have a `preview` boolean. `true` chooses the block for the website feed, as described in [section 5.1](#51-choosing-feed-blocks).

Clients MUST allow adding, removing, and reordering blocks within a post without losing the remaining blocks or their metadata. Removing a block only changes that post's content; asset deletion follows section 7. A media-only, code-only, quote-only, or link-only post is valid. Clients MUST NOT invent a post title, a separate gallery post schema, or parallel text/media arrays.

### 4.1 Paragraphs And Quotes

NovaNet supports `*emphasis*`, `**bold**`, `***bold italic***`, `[label](https://example.com)`, and inline code enclosed by single backticks in paragraph and quote text and the website's `profile.bio`. Inline formatting is flat and confined to one line. Link labels are plain text. Paragraph text also supports headings and flat lists as defined in section 4.1.3. Underscore emphasis, images, HTML, and nested formatting are unsupported.

Clients MUST store literal source text, not rendered HTML or pre-escaped entities. Newlines remain actual characters, serialised as `\n` or `\r` by a JSON serializer. A rich editor MUST only offer formatting it can faithfully encode in this grammar. Quote attribution can be written in the text or another paragraph; there is no separate attribution field.

This deliberately small, dependency-free grammar replaces the recursive parser from 0.3.x. It uses familiar Markdown notation without claiming CommonMark compatibility. The [recorded decision](docs/decisions/inline-markdown.md) explains the requirements and tradeoffs.

#### 4.1.1 Inline Markdown Parsing

Clients MUST follow these rules for generated feeds and any independent previews. Scan source from left to right, attempting a backslash escape, a code expression, a link expression (including unsupported image syntax beginning `![`), then an asterisk expression. Ordinary characters accumulate as text. Expressions are consumed whole before rendering; there is no recursive rendering.

A **line boundary** is LF or CR. Stop expression searches before either character or at the end of the string. The inline stage preserves all line endings. **Whitespace** for delimiter checks and trimming is only ASCII U+0009–U+000D and U+0020. Other Unicode whitespace is ordinary text. Implementations MUST use these character definitions rather than their platform's defaults, and recognise ASCII delimiters even when followed by combining characters.

| Construct | Parsing and rendering |
| --- | --- |
| Backslash escape | Outside code, a backslash escapes only `*`, U+0060 (backtick), `[`, `]`, `(`, `)`, and `\`. Consume both characters and append the second literally. Before any other character, or at end of input, retain the backslash. Escapes apply inside valid asterisk expressions and link labels/destinations. Invalid expressions retain their original source, including backslashes. |
| Delimiter runs | Count the entire contiguous run of `*` or backticks at the opener. Search for a closing run of exactly the same length on that line; other run lengths do not close it. Asterisk runs longer than three and backtick runs longer than one render their entire expression literally, including any apparent formatting inside. |
| Inline code | A matched pair of single backticks emits `<code>…</code>`. Its content is literal: preserve spaces, tabs, escapes, and Unicode; apply no Markdown or emoji substitution. A differing-length backtick run inside makes the expression unsupported and literal. Backslashes do not escape code delimiters. |
| Asterisk formatting | Emit `<em>…</em>` for one asterisk, `<strong>…</strong>` for two, or `<strong><em>…</em></strong>` for three when decoded content is non-empty and its first and last characters are not whitespace. Escape sequences decode to literal text. A differing-length star run, or an unescaped backtick or `[`, makes the expression unsupported. When searching for its close, consume such code/bracket expressions as units, so their stars cannot close the outer expression. Asterisk formatting can occur inside a word; underscores have no delimiter role. |
| Link label | Starting at `[`, find the matching unescaped `]` on the same line using bracket depth. Decode escapes. Any unescaped nested `[` makes the link unsupported. The label must be non-empty after whitespace trimming, but rendering preserves its surrounding whitespace. Asterisks and backticks in a label are literal text. The `]` must be immediately followed by `(`. |
| Link destination | Find the matching unescaped `)` using parenthesis depth, on the same line. Balanced nested parentheses are supported as URL characters. Decode escapes and trim whitespace at both ends; any remaining whitespace makes the link invalid. Do not decode entities or percent escapes. Link titles are unsupported. |
| Link acceptance | Accept destinations with an ASCII case-insensitive prefix of `http://`, `https://`, `mailto:`, a single leading `/`, or `#`. Reject empty destinations, ordinary relative paths, protocol-relative `//`, and other schemes. This is a prefix allowlist, not full URL validation. Clients SHOULD author absolute HTTPS URLs for portable links. |
| Link rendering | Emit `<a href="…">escaped plain label</a>`. HTTP/HTTPS destinations additionally have `target="_blank" rel="noopener noreferrer"`. Feed output resolves leading-slash paths against the public base URL as described in section 9.3. |
| Image syntax | `![label](destination)` is unsupported. Consume the following bracket/link expression and retain the whole original source as literal text, without creating a link from its label. |
| Invalid or incomplete expression | Emit the original consumed source as escaped text. A closed but invalid expression consumes through its closing delimiter. An unclosed expression consumes through the end of its line. A bracket label without the immediately following `(` consumes through its `]`. Resume scanning after that range; its contents MUST NOT be reconsidered as formatting. |

Ordinary and decoded text MUST be HTML-escaped. Literal HTML and entity spellings are text: `<b>&amp;</b>` becomes `&lt;b&gt;&amp;amp;&lt;/b&gt;`. Attribute values MUST also escape quotes. Equivalent safe entity spellings are acceptable. Emoji substitution is a separate website display feature for ordinary text, asterisk formatting, and plain link labels; feeds retain Unicode emoji.

For prose within paragraphs and quote blocks, replace each LF or CRLF after inline rendering with `<br>`; the feed helper additionally writes formatting whitespace after the break. A lone CR is retained. Profile bios use the inline stage without this paragraph line-break conversion. Source strings MUST remain unchanged when saved.

#### 4.1.2 Inline Markdown Conformance Fixtures

[fixtures/inline-markdown.json](fixtures/inline-markdown.json) is the normative source/output table for this grammar. Clients MUST verify feed generation and any independent preview parser against the fixtures for the NovaNet release they support. The fixtures are data, not a client runtime dependency.

Each case has an `id`, a literal JSON `source`, and expected inline `html`. Decode JSON once. Expected fragments omit paragraph/quote wrappers and the later line-break conversion. Website checks disable OpenMoji. Feed checks use `feedBaseUrl`, comparing against `feedHtml` when present and otherwise `html`. Safe equivalent escaping and attribute serialisation are acceptable, but text, whitespace, element nesting, link destinations, and link attributes MUST agree. Compare fragments before a browser can repair malformed HTML nesting.

```text
Source                          Expected inline HTML
*emphasis*                      <em>emphasis</em>
word*inside*word                 word<em>inside</em>word
_word_                          _word_
**bold**                        <strong>bold</strong>
***bold italic***               <strong><em>bold italic</em></strong>
* leading*                      * leading*
*one\* two*                      <em>one* two</em>
`a\*b`                          <code>a\*b</code>
``x``                           ``x``
[*label*](#x)                    <a href="#x">*label*</a>
[*label*](javascript:x)          [*label*](javascript:x)
[x](#a(b)c)                      <a href="#a(b)c">x</a>
```

#### 4.1.3 Headings And Lists

Scan each `paragraph.text` independently, one LF- or CRLF-delimited line at a time. Markers must start at the first character of the line and be followed by one or more ASCII spaces or tabs, then non-empty text. A lone CR does not delimit a line and disqualifies a line from block formatting.

| Syntax | Rendering |
| --- | --- |
| One to six hashes, such as `# Heading` | Emit `<h1>` through `<h6>` according to the number of hashes. Trailing hashes are ordinary text. |
| `- Item`, `+ Item`, or `* Item` | Consecutive unordered lines form one `<ul>`, even if the markers differ. Each line is one `<li>`. |
| One to nine ASCII digits and a period, such as `3. Item` | Consecutive ordered lines form one `<ol>`. Use the first marker's number as its start and count up for subsequent items regardless of their original numbers. Omit the `start` attribute when the start is 1. |

Render the text after each marker and its separating whitespace with the existing inline grammar. A heading, unmarked line, blank line, or change of list type ends a list. Indented markers and continuation lines are ordinary prose. There is no nesting, task-list syntax, block quoting, fenced code, or Setext heading syntax. Quotes and profile bios use inline formatting only.

Render contiguous unmarked lines as a paragraph with the existing line breaks. When at least one heading or list is recognised, discard blank lines at the edges of these prose runs and preserve line breaks within them. A blank line contains only ASCII spaces or tabs, or is empty. When no heading or list is recognised, use the existing single-paragraph rendering unchanged.

[fixtures/post-markdown.json](fixtures/post-markdown.json) defines the expected paragraph fragments for website, feeds, and independent previews. Compare semantic elements and text according to section 4.1.2, ignoring serialisation whitespace between block-level elements and the website's layout wrapper.

### 4.2 Code And Syntax Highlighting

`code` is always the canonical plain source. Clients MUST preserve spaces, tabs, blank lines, and line endings, and MUST NOT HTML-escape or reformat code while saving it. Language is independent of highlighting: any language can be stored as plain code. Clients SHOULD write an explicit language identifier and MAY supply a `label`. The website heading uses a non-empty `label`, otherwise a non-empty `language`, otherwise `Code`. `label` is plain display text; it does not select a highlighter. Omitted or empty language means unspecified: the website and feeds omit language-specific HTML attributes rather than assume a language. Generated feeds do not include the displayed label.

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

#### Media Captions

Image and video blocks MAY contain an optional `caption` string. Captions are visible plain text, separate from accessibility descriptions in `alt`. They do not support inline Markdown, HTML, timed subtitles, or transcript tracks. Clients MUST save literal source, without HTML escaping, and preserve line breaks. Missing, empty, or whitespace-only captions display nothing; the browser defensively ignores non-string captions. Existing posts require no new field.

Clients that create or edit images or videos MUST support adding, editing, and removing captions for those blocks, including each image in a gallery. They MUST preserve existing captions during unrelated changes and give the owner a chance to revise a caption when replacing its media. Removing a caption SHOULD remove the field. Captions MUST NOT be copied into `alt` automatically or used as a replacement for alternative-text editing.

In the website feed, a post whose complete supported content is exactly one image or video (a **photo post**) displays a non-empty caption over its image, video poster, or placeholder. This is determined per thread member from its full content, before preview clipping or hiding. Automatic multiple-media and mixed-content feed previews display no captions, even when only one media item remains visible. Chosen feed blocks show captions as described in section 5.1. Detail views display each caption beneath its image or video player using semantic `figure`/`figcaption` markup. Image links and video controls remain usable. Caption text wraps and retains line breaks.

Caption sizes follow 90% of `theme.fontSizes.supportingText`, with the optional advanced `theme.fontSizes.overrides.mediaCaption` override. Detail captions use the muted post-text colour; feed overlays reuse the media-overlay background derived from `theme.colors.inverseBackground` and text from `theme.colors.inverseText`. No caption config is required.

### 4.4 Videos And Posters

Clients MUST copy the playable video into the site's assets and SHOULD create a representative poster image. The owner MUST be able to choose or replace the poster and edit `alt`. If poster preparation fails, the client MUST explain that the feed will show a generic Video placeholder and allow intentionally saving the completed post without a poster.

`poster` is a site-relative image path or an absolute HTTP/HTTPS URL. `typeHint`, when supplied, MUST be a MIME type matching the actual video, such as `video/mp4`. The current renderer infers `.webm` as `video/webm`, `.mov` as `video/quicktime`, and other extensions as `video/mp4` when no hint is provided. Query strings and unusual formats make an explicit hint particularly useful. File-extension recognition does not guarantee that a browser can decode its codecs.

Clients MUST prepare or verify playback in their documented target browsers and SHOULD offer conversion when imported video is unsuitable. The website does not transcode. On replacement, clients MUST regenerate or deliberately retain the poster and update the MIME hint. A stale poster MUST NOT be silently carried over to an unrelated video.

The feed uses a poster or placeholder; the detail view has video controls. `alt` describes the preview and supplies the video link's text in feeds; it is not a caption or transcript track. Timed subtitle/caption-track data is not currently supported by the post contract.

### 4.5 Links And Preview Metadata

For link blocks, clients MUST require an absolute HTTP or HTTPS URL with a hostname. Unlike inline Markdown links, the current card renderer expects an absolute URL and is not designed for `mailto:` or relative paths.

Clients MUST allow editing `title`, `description`, `site`, and `image`. These are plain strings, not HTML. They SHOULD fetch preview metadata outside NovaNet and let the owner correct it. A link MUST remain publishable with just `url` when metadata is unavailable. NovaNet falls back to the URL for the title and its hostname for the site label, and performs no browser-side preview fetch.

When the URL changes, clients MUST refresh derived metadata or explicitly ask whether to retain the owner's existing preview; they MUST NOT silently keep a preview for the old destination. Automatically fetched metadata MUST be treated as untrusted text, and missing or unsuitable preview images MUST not prevent saving the link.

Clients SHOULD download selected preview images into the site's assets for reliable hosting; an absolute HTTPS image URL is also supported. Any fetched image must follow the same media preparation and file-output rules as other images. Feed output currently represents a link block as a text link, without its rich preview card.

## 5. Threads, Pinning, And Feed Previews

Clients MUST allow creating a follow-up to an existing post, including another follow-up. They MUST save each member as its own object with its own stable ID, date, content, and optional emoji, using only `parentId`. They MUST reject self-parenting, missing parents on new or edited relationships, and cycles, including cycles caused by moving a parent beneath its descendant.

Clients MUST show enough thread context to make the selected parent clear. Detaching a member removes `parentId`; its descendants remain attached to it. Reparenting MUST be explicit. It can change thread membership, feed position, filtering, and pinning.

The website groups threads before filtering and pagination. A thread counts as one of 20 feed items. Any member's emoji can match a filter, and any pinned member pins the entire thread. The root appears first; other members are ordered by depth, then source order among peers, not by date. Group position derives from the first encountered member after pinned-post promotion. Details show the complete thread. Each member displays its own optional emoji using the same artwork and filtering rules as a standalone post; follow-ups keep their own cards without a horizontal divider before them. Feeds retain separate entries and related-post links. Missing parents leave posts as roots, and cycles display as standalone posts; these are defensive fallbacks, not valid relationships for clients to create.

Clients MUST expose pinning and preview options per post. A thread-level unpin control MUST clear `pinned` on every pinned member; changing only the root does not necessarily unpin the thread.

| Option | Website behaviour |
| --- | --- |
| Omitted `previewImages` | A gallery for multiple images with only images and at most one paragraph or quote; otherwise the first image. |
| `previewImages: "none"` | Hide image blocks in the website feed preview. |
| `previewImages: "first"` | Preview the first image. |
| `previewImages: "all"` | Preview images as a gallery, up to four tiles with an extra-image count. |
| Omitted `previewCode` or `"single"` | Include a snippet in abbreviated previews when there is exactly one code block. |
| `previewCode: "none"` | Hide code blocks in website feed previews. |

These policies apply when the post has no chosen feed blocks. They are per member, do not hide link-preview images or video posters, and do not shorten detail or feed output. NovaNet also derives text and mixed-content previews from block composition.

An automatic preview shows the first prose paragraph inside each selected `paragraph` block, along with any leading headings. Blank lines and recognised headings or list markers end the prose paragraph. Single line breaks within prose are preserved. When a list comes before prose, its first item serves as the excerpt. The card shows the configured `moreInside` label when it omits content within a paragraph block.

Clients MUST NOT discard full content to produce a preview. A preview feature SHOULD use the actual shared renderer; a separate approximation MUST make clear that the deployed site can differ. There is no supported field for a custom excerpt, text-length limit, or saved card colour.

### 5.1 Choosing Feed Blocks

From 1.0.0, a post can choose which of its blocks the website feed shows. Mark each chosen block with `"preview": true`:

- When no supported block has `preview: true`, the post uses the automatic preview above.
- Otherwise the feed shows exactly the marked blocks, in post order. `previewImages` and `previewCode` have no effect.
- Paragraph blocks appear in full, without an excerpt. The first paragraph of the first chosen text block uses the opening text size and later text uses the body size, as in the detail view.
- Two or more neighbouring chosen images without captions share the feed's grid, which has up to four tiles and an extra-image count. “Neighbouring” refers to the chosen blocks. Every other chosen image or video appears in its own place, with any caption beneath it. A photo post keeps its caption overlay.
- Videos show their poster or placeholder, as in every feed card.
- The card shows the `moreInside` label when at least one supported block is not marked. It omits the label when every block is marked.

Only the JSON boolean `true` marks a block. Clients SHOULD omit the field on other blocks rather than write `false`, and MUST keep the mark with its block when blocks are edited or reordered. The choice belongs to each thread member separately. It does not change detail views, RSS or JSON Feed.

Clients that edit posts on a 1.0.0 website MUST allow including and excluding each block, and returning to the automatic preview. They SHOULD start from the blocks the automatic preview already shows. Marking no blocks returns to the automatic preview, and clients MUST make that clear. Websites before 1.0.0 ignore the field; clients MUST NOT offer it there.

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

Editing or deleting a post, replacing a profile photo, or removing a preview image MUST NOT delete the old file by default. Media may be shared by other posts, pages, config, HTML, or custom pages. An optional cleanup feature MUST check all relevant references, show the proposed removals, and require explicit approval. The repository's unused-media audit remains a separate deferred task.

## 8. Configuration Editing

### 8.1 Save And Reset Behaviour

Clients MUST edit the site's real `config.json`, preserving unknown settings and untouched sections. They MUST apply changes to individual keys in the current object rather than replacing it with a starter config or the browser's expanded defaults. Config MUST remain a JSON object; nested sections MUST be objects and list settings MUST be arrays. Clients MUST reject `null` or wrong types where the renderer expects these structures.

The browser recursively merges missing object keys with defaults in `script.js`; supplied arrays replace the entire default array. Clients MUST retain profile-link and post-colour order. A reset control MUST distinguish removing an override from assigning an empty value. Defaults can change with NovaNet updates, so clients SHOULD preview resets against the site's own renderer.

**0.7.0 configuration reference:** [Configuration Reference For Clients](docs/configuration-reference.md) defines the machine-readable [configuration-reference.json](docs/configuration-reference.json), published as product documentation at each release tag, outside the website. It supplies suggested editor labels, affected elements, types, fixed defaults, automatic relationships, starter choices, placeholders and primary/advanced grouping. Sites MUST NOT be required to contain or host a copy. Clients supporting config editing MUST use the site's `VERSION` to select matching supported rules and validate the reference's `formatVersion` and `novaNetVersion` when consuming it. Clients MAY bundle references for offline use or fetch/cache the exact tagged file; they MAY implement equivalent verified rules themselves. They MUST NOT use a newer release or the moving product `main` as a fallback for an unsupported site. Missing versions, references or unsupported formats MUST produce a useful limitation rather than guessed defaults or rewritten data.

Editors MUST show the effective omitted-key value or automatic relationship and explain where a setting is used, even when no key is saved. An unset setting without a renderer default MUST have a meaningful unset/required state. Editors MUST distinguish saved explicit values from defaults, including explicit values equal to a current default. Opening, previewing, cancelling or saving unrelated edits MUST NOT materialise missing settings. Reset removes the selected key only. Automatic CSS relationships MAY be displayed symbolically; a fixed pixel value is not always available. The text-size requirements in section 8.4 also apply.

In 0.7.0, fixed omitted-key defaults match the shipped starter values, including profile placeholders, assets, fonts and the complete post palette. `starterValue` identifies an explicit starter choice; `default` defines omission, including automatic rules for settings the starter leaves absent. Generated metadata and feeds resolve missing output settings to those same fixed defaults, preserving explicit empty values and applying the context rules in section 9. Clients MUST NOT assume that runtime preview updates the saved page header or feeds. They MUST update those static files themselves before treating a config change as complete. The placeholder public URL is not an owner's real address; clients MUST require the intended public URL before completing setup/output preparation.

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

Clients MUST explain name versus handle and allow using either identity. An omitted or explicitly empty `profile.handle` uses the resolved name in 0.7.0; it no longer restores `@you`. There is no `kicker` field in the current profile contract.

Profile links MUST be editable, reorderable, and removable without affecting unrelated links. Clients SHOULD allow importing/replacing the profile photo and preparing the favicon variants externally. New assets follow section 7. Empty favicon paths mean no configured icon; generated favicon links do not use the browser's profile-photo fallback.

Links to the website's `feeds/rss.xml` and `feeds/feed.json` appear as text links in the page footer, without their optional emoji. They remain configured in `profile.links`, retaining their labels, destinations, and relative order. The renderer recognises site-relative URLs and absolute URLs for those feeds at the configured public site URL or current preview URL. Other profile links stay in the sidebar alongside the location badge. Clients MUST NOT relocate feed-link data or add duplicate links to reproduce this presentation.

### 8.3 Feature Switches

All values in `features` below MUST be JSON booleans. Turning a feature off MUST retain the related post data so it can be turned on again.

| Field | Effect |
| --- | --- |
| `openmoji` | Use vendored OpenMoji artwork instead of native Unicode emoji. Attribution remains visible when enabled. |
| `postEmoji` | Show or hide post icons. |
| `postHandle` | Show or hide attribution on posts; does not remove the sidebar heading or feed author. |
| `filterByEmoji` | Enable clicking post icons to filter the feed. From 1.0.0, also show every emoji used on the site as categories in the profile area. The categories need `postEmoji` too. |
| `postHoverRotation` | Enable post-card hover rotation. |
| `postHoverShadow` | Enable the stronger post-card hover shadow. |
| `hideProfile` | From 1.0.0, when `true`, hide the profile photo, name, bio, location and links. Defaults to `false`. Saved details are kept and still supply post attribution and feed authors. |
| `hideNavigation` | From 1.0.0, when `true`, hide the lists of pages and categories in the profile area. Defaults to `false`. It does not change `filterByEmoji` or any page's `listed` value. When this and `hideProfile` leave nothing to show, the posts use a single centred column. |

Clients MUST preserve OpenMoji attribution when artwork is enabled. Selecting a standard Unicode emoji does not require downloading a new asset as part of posting; standard artwork is vendored with the website. Clients MUST NOT introduce custom named-icon syntax.

### 8.4 Theme Settings

Clients MUST support editing the following current theme groups. They SHOULD offer simple controls and a preview, while retaining valid CSS strings they cannot express through a colour picker or slider.

| Group | Keys and validation |
| --- | --- |
| `theme.palette` | `id` of a palette in the [configuration reference](docs/configuration-reference.md). Sets every colour, the post cards and the light or dark scheme. |
| `theme.colorScheme` | Optional advanced setting, normally absent. CSS colour-scheme string that replaces the palette's light or dark scheme. It does not select a palette. |
| `theme.fontFamily` | CSS font-family string, including fallback fonts. |
| `theme.fontStylesheet` | Site-relative stylesheet path, absolute HTTP/HTTPS URL, or `""` for no external font stylesheet. Changing a font name alone does not download that font. |
| `theme.colors` | Optional advanced settings, normally absent, that replace the palette's colours: `pageBackground`, `pageText`, `surfaceBackground`, `accent`, `controlBackground`, `controlHoverBackground`, `postText`, `postSurfaceBackground`, `inverseBackground`, `inverseText`, `syntaxKeyword`, `syntaxType`, `syntaxLiteral`, `syntaxComment`, `syntaxMeta`. Values are non-empty CSS colour strings, including alpha colours. |
| `theme.shadowScale` | JSON number of zero or more that scales every shadow. `1` is the standard size and `0` removes shadows. |
| `theme.shadowColor` | Non-empty CSS colour string for every shadow. Its opacity sets the strength of the strongest shadow. |
| `theme.shadowDirection` | JSON number: the direction every shadow falls, in degrees clockwise. `0` is up, `90` is right and `180`, the standard, is down. |
| `theme.shadows` | Optional advanced settings, normally absent: `surface`, `post`, `postHover`, `content`. CSS box-shadow strings, including multi-shadow values and `none`, that replace the shared settings. Clients need not offer controls for them, but MUST preserve them as described below. |
| `theme.textScale` | Positive JSON number that scales all text together. `1` is the standard size. |
| `theme.fontSizes` | Optional advanced settings, normally absent. Individual CSS font sizes that replace the scaled defaults. Clients need not offer controls for them, but MUST preserve them as described below. [Text Sizes](docs/text-sizes.md) defines every key, default and relationship. |
| `theme.radiusScale` | JSON number of zero or more that scales every rounded corner. `1` is the standard rounding and `0` gives square corners. |
| `theme.radii` | Optional advanced settings, normally absent: `card`, `profilePhoto`, `emoji`, `media`, `linkPreview`, `linkPreviewImage`, `control`. CSS border-radius strings that replace the scaled defaults; `"0"` gives square corners. Clients need not offer controls for them, but MUST preserve them as described below. |
| `theme.postBackgrounds` | Optional advanced setting, normally absent. Ordered array of non-empty CSS colour strings that replaces all the palette's card colours. One colour gives a uniform card background. A missing, empty or unusable array uses the palette's card colours. The first active palette entry also backs missing, empty-filter and load-error cards. |

Clients SHOULD refer to the `control` role as **Buttons and badges** in editor UIs, including the `controlBackground` and `controlHoverBackground` colours and any `theme.radii.control` corner rounding. Keep the saved configuration keys unchanged.

`pageText` is used on `pageBackground`, `surfaceBackground` and both control backgrounds. `postText` is used on every `postBackgrounds` entry and the tints derived from `postSurfaceBackground`. `inverseText` is used on `inverseBackground` for inline/block code and on its media-overlay tint. Clients MUST present these relationships together and preview contrast for every relevant background; equal starter values do not make `pageText` and `inverseText` interchangeable.

Secondary text, borders, emoji/badge/link-preview backgrounds, hover treatments and reply backgrounds derive from the configured surface colours. Clients implementing independent previews MUST follow the [theme colour rules](docs/theme-colours.md#derived-colours), including CSS colour mixing rather than a hex-only white tint. A preview using the shared renderer inherits these rules directly. Selection uses `accent` on `pageBackground`; scrollbars use the corresponding page or inverse pair where the browser supports author styling. Native browser controls and intrinsic media/artwork colours are outside this palette.

Syntax roles group the nine token classes: `syntaxKeyword` covers `keyword`, `call`, and `property`; `syntaxType` covers `type`; `syntaxLiteral` covers `string` and `number`; `syntaxComment` covers `comment`; `syntaxMeta` covers `dotAccess` and `preprocessing`. Untyped/plain code uses `inverseText`. Clients offering individual colours MUST support all five roles without changing token data. `theme.shadows.content` is shared by profile images, nested follow-ups, snippets and play badges; `surface` is for the profile panel, and `post`/`postHover` are for outer cards.

**0.5.0 theme migration:** The former colour names are not runtime aliases. Clients MUST implement the [old-to-new mapping and merge review](docs/theme-colours.md#moving-from-04x) before upgrading a site's config. Merged values that differ require a visible preview or an explicit owner choice. Rename `postColors` to `postBackgrounds` without reordering it; move shadow strings out of `colors` into `shadows`; retain unrelated and unknown fields. Ordinary post/config edits MUST NOT silently perform a version upgrade. Unsupported clients MUST preserve the model unchanged or refuse the unsupported edit. Preparing migrated metadata uses `pageBackground`; feed colours and token data do not change.

Clients MUST validate new values against their corresponding CSS property instead of accepting only hex colours or numeric sizes. They MUST NOT inject values as arbitrary stylesheet source. Values depending on custom CSS variables MAY need the owner's stylesheet to preview correctly.

**1.0.0 palettes:** Clients supporting configuration editing MUST offer the palettes in the configuration reference, showing each palette's name and most prominent colours and whether it is light or dark. Save the chosen `id` in `theme.palette`. Clients MUST NOT ask separately for a light or dark scheme when a palette is chosen.

Saved `theme.colors`, `theme.postBackgrounds` and `theme.colorScheme` values replace the palette's. When all of a site's resolved colours equal a palette, clients SHOULD show that palette as selected, even if the config lists the colours. Otherwise they MUST show that the site uses custom colours. When the owner chooses a palette, clients MUST remove those saved individual values in the same edit, apart from unknown fields, so the palette appears as designed. They MUST tell the owner beforehand that custom colours will be replaced, and let them return to the saved colours before saving. Clients MUST NOT remove individual colours when opening a config or saving another setting. Preserve an unknown saved palette until the owner chooses another.

Clients that also offer individual colour controls MUST place them in a separate, initially collapsed advanced section. A client that suggests or generates themes SHOULD choose one of these palettes.

**1.0.0 text size:** Clients supporting configuration editing MUST offer a single text-size control that edits `theme.textScale`. A slider from 80% to 140% in steps of 5% is recommended. Save a JSON number, such as `1.1`. Resetting the control removes the key. Preserve and show a valid saved value outside the control's range until the owner changes it.

Individual sizes in `theme.fontSizes` are advanced settings, intended for hand editing. A saved size replaces its default and does not follow `theme.textScale`. Clients MUST tell the owner when saved individual sizes will not follow the text-size control. They MAY offer an explicit action that removes those sizes. Text-size edits MUST preserve individual sizes and unknown fields inside `theme.fontSizes`, apart from the starter values described next.

Configs from before 1.0.0 usually contain all eleven starter sizes, which would stop the text-size control having any effect. When an owner changes the text size and the saved config has no `theme.textScale` key, clients SHOULD remove main sizes that exactly match the [earlier starter values](docs/text-sizes.md#moving-from-09x) in the same edit. If `theme.textScale` is already saved, clients MUST treat every individual size as the owner's choice. Clients MUST NOT remove sizes when opening a config or saving another setting.

Clients that also offer individual size controls MUST place them in a separate **Advanced text sizes** section, initially collapsed where disclosure is supported. They MUST explain affected text, show whether each size is automatic or set by hand, and reset a size by removing its key. New values MUST be valid CSS `font-size` strings, and valid expressions unsupported by simple controls MUST survive round trips. Clients MUST NOT save calculated automatic sizes. See [Text Sizes](docs/text-sizes.md) for the defaults.

**1.0.0 corners and shadows:** Clients supporting configuration editing MUST offer a single rounded-corner control that edits `theme.radiusScale`, and one set of shadow controls that edits `theme.shadowScale`, `theme.shadowColor` and `theme.shadowDirection`. Sliders from 0% to 200% in steps of 10% are recommended for both scales. Save scales and directions as JSON numbers. The colour control MUST support opacity. Resetting a control removes its key. Preserve and show valid saved values outside a control's range until the owner changes them.

Individual values in `theme.radii` and `theme.shadows` follow the same rules as individual text sizes. A saved value replaces the shared settings. Clients MUST tell the owner when saved individual corners or shadows will not follow the controls, and MAY offer an explicit action that removes them. Edits to the shared settings MUST preserve individual values and unknown fields in both groups, apart from the starter values described next.

When an owner changes the corner control and the saved config has no `theme.radiusScale` key, clients SHOULD remove `theme.radii` values that exactly match the [earlier starter values](docs/corners-and-shadows.md#moving-from-09x) in the same edit. When an owner changes a shadow control and the saved config has none of the three shared shadow keys, clients SHOULD do the same for `theme.shadows`. If a group's shared setting is already saved, clients MUST treat its individual values as the owner's choice. Clients MUST NOT remove individual values when opening a config or saving another setting. Clients that also offer individual controls MUST place them in a separate, initially collapsed advanced section.

Before upgrading a 0.5.x config, clients MUST apply the [text-size migration](docs/text-sizes.md#migrating-from-05x) to the owner's existing values, snapshotting the old object because `postBody` changes meaning. Preserve distinct sizes with overrides, including the formerly emoji-derived gallery count. `feedHeading` is removed without a runtime alias. Upgrades MUST NOT replace personal config with an example or run silently during ordinary saves. No post/feed or managed HTML regeneration is required for this change alone.

The automatic profile heading follows `theme.textScale`. Hand-set `profileHeading` and `profileHeadingMobile` sizes are capped at `2.2rem` by the shared renderer; smaller sizes are honoured. An identity without whitespace stays on one line and reduces its font size further when necessary to fit the available width; identities with whitespace may wrap. Clients SHOULD reflect this behaviour in previews and MUST retain the complete identity text.

When the profile card is above the feed on smaller screens, its photo stays on the left and its heading, bio, and details stay on the right, aligned to the top. The photo scales down on narrow screens. Without a profile photo, the text uses the full card width.

Clients SHOULD check readable text/background contrast in previews and show main and small-screen layouts. They MUST NOT promise a per-post colour choice: card colours are selected by the website and remembered per browser session, with related colours derived for follow-ups. The snippet wrap state is also a reader interaction, not a theme or post setting.

### 8.5 Labels

`labels` contains optional plain-text strings. [Labels And Wording](docs/labels.md) is the complete key/default/placeholder contract for visible text, accessibility descriptions, counts, dates, feed summaries and feed-discovery titles. Clients supporting configuration editing MUST support these settings, including optional locale plural-category variants, explain their uses, and provide reset-to-default without materialising missing defaults. They MUST preserve unknown label keys and unrelated fields. The complete OpenMoji attribution wording, names and links remain fixed and MUST NOT be exposed as editable labels.

Dynamic phrases use named placeholders, substituted once as plain values and escaped in the final text/attribute context. Clients MUST validate placeholders in new edits against the per-key contract and retain valid Unicode and template expressions. They MUST NOT accept label HTML or executable expressions. Empty/non-string values use English defaults; hiding controls through empty labels is unsupported. Unsupported saved placeholders remain literal and must be preserved until explicitly edited/repaired. Independent previews MUST match the documented plural and date rules.

Page navigation uses `previousPage`/`nextPage`, distinct from `previousPost`/`nextPost`. The unused `threadReply` key is no longer supported; `threadReplies` still labels the follow-up group, while `thread` labels related-post links in feeds. An explicit 0.6.0 upgrade MUST preserve customised old pagination wording in the new page keys and customised mount accessibility names in the corresponding config labels when absent. See [the upgrade steps](docs/labels.md#upgrading-to-060). The renderer applies `profileRegion`/`postsRegion` to the existing mounts at runtime; clients MUST preserve the source shell rather than replace it. Native media controls remain browser/OS controlled; changing `site.language` does not translate saved English labels.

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
4. Generate both feeds from the resulting production posts and config, and synchronise the config-managed HTML head. Refresh enabled prepared post output when changing posts.
5. Save or export the source files, generated output, and assets together. Do not mark a partially written result as complete.
6. Report completion only after these outputs are ready for an ordinary static preview or publication, with no further generator, Action, or host processing needed.

| Change | Required file results |
| --- | --- |
| Create, edit, reorder, or delete posts | Updated `posts.json`, required new assets, and both regenerated feeds. The main HTML head must still match the current config. |
| Create, edit, reorder, or delete pages | Updated `pages.json` and required new assets. |
| Edit production config | Updated `config.json`, required new assets, synchronised `index.html` head, and both regenerated feeds. |

Clients MUST own the metadata and feed generation below. They MUST NOT depend on `scripts/update-site.py`, GitHub Actions, Python being installed, or a hosting build. A client MAY use a shared library or its own equivalent implementation. The current script is a temporary reference for parity checks; the file contracts below remain required after that script is removed.

Clients SHOULD stage the output before replacing an existing site so generation or file-write failures leave a recoverable last complete version. They MUST retain recoverable edits and explain a failed or incomplete operation instead of reporting success. Built-in preview serving is optional, but the output MUST be usable with an ordinary HTTP static-file server: opening `index.html` directly as a `file:` URL is not a valid preview because the renderer fetches JSON.

### 9.1.1 Optional Prepared Post Data

Sites and clients MAY opt in to [prepared post data](docs/prepared-post-data.md). Sites remain complete with the canonical `posts.json` and the other required files in section 1. Clients MUST always edit `posts.json` and generate both feeds from it. Clients MUST NOT treat prepared files as input for post editing.

When adding, editing, reordering, pinning, reparenting or deleting posts on a site with either prepared entry file, a client MUST either regenerate the complete prepared set from the final canonical snapshot in the same save or remove both prepared entry files as part of explicitly disabling the feature. If the client supports neither, it MUST explain the limitation and leave the site files intact. A config-only change does not require regenerating prepared data because the browser applies the current theme, labels, and settings at render time.

### 9.2 Managed HTML Head

`index.html` belongs to the site. Keep one each of the renderer's `#profile`, `#posts`, and `#site-footer` mounts, the standard layout classes when retaining its design, and the shared stylesheet/script links. The classic script loads after the mounts. Shared icons are resolved relative to `script.js`, so the demo and sites hosted at subpaths use the same vendored assets. Ordinary client edits MUST NOT change these shell bindings.

Clients MUST update the existing `index.html`, preserving customised markup, attributes, body content, and unrecognised head elements. They MUST NOT replace the entire page with a bundled starter template. Updates MUST target the existing managed elements; a customised page missing a required target MUST produce a clear error or an explicit repair choice rather than silently remaining out of sync.

Optional changes to NovaNet's example HTML need not be adopted. Required shell-contract changes are breaking releases with explicit migration instructions; product upgrades are outside ordinary post/config editing. Clients MUST NOT silently apply a new example shell or assume that a synced `VERSION` means every required site migration is complete.

| Managed element | Value from saved production config |
| --- | --- |
| `<html lang>` | `site.language`, falling back to `en-IE`. Preserve other attributes. |
| `<title>` | `site.title`, falling back to `Your site name`. |
| `<meta name="description">` | `site.description`; omitted uses `Your home on the internet.`, explicitly empty remains empty. |
| `<meta name="theme-color">` | `theme.colors.pageBackground`, otherwise the page background of the site's palette, otherwise `#292a2b`. |
| RSS alternate-link title | `labels.rssTitle`, substituting `{title}` with the resolved site title; default `{title} RSS`. Keep its feed path. |
| JSON Feed alternate-link title | `labels.jsonFeedTitle`, substituting `{title}` with the resolved site title; default `{title} JSON Feed`. Keep its feed path. |
| `<link data-config-font>` stylesheet href | Resolved `theme.fontStylesheet`, using the starter stylesheet when omitted; `data:text/css,` when explicitly empty. |
| `<link data-config-favicon="favicon32">` href | Resolved `assets.favicon32`, using the starter path when omitted; an empty string when explicitly empty. |
| `<link data-config-favicon="favicon16">` href | Resolved `assets.favicon16`, with the same omitted/empty rule. |
| `<link data-config-favicon="appleTouchIcon">` href | Resolved `assets.appleTouchIcon`, with the same omitted/empty rule. |
| `<link data-config-favicon="shortcutIcon">` href | Resolved `assets.shortcutIcon`, with the same omitted/empty rule. |

Clients MUST escape generated text and attribute values for their HTML context. Runtime JSON configuration still controls the profile, theme values, and feature flags; it does not replace these required static head updates.

### 9.3 Shared Feed Values And Content

Clients MUST generate feeds from the complete resulting `posts.json` array, in source order, without website pagination, filtering, or pin promotion. Every post, including every thread member, remains a separate entry. No titles are invented for entries. A valid empty array produces valid empty feeds.

Shared metadata comes from production config after resolving omitted fixed settings against the starter defaults. Explicit empty values remain empty before applying the following context rules:

| Value | Rule |
| --- | --- |
| Site title | Resolved `site.title`, otherwise `Your site name`. |
| Author name | Resolved `profile.name`, then resolved `profile.handle`, then `Your name here`. |
| Base URL | `site.url` with trailing slashes removed; MUST be the intended valid public HTTP/HTTPS URL, including any subpath. |
| Feed description | Resolved `site.description`, then resolved `profile.bio`, then an empty string. |
| Language | Resolved `site.language`, otherwise `en-IE`. |
| Related-post label | `labels.thread`, otherwise `Thread`. |

Each entry URL is `{base URL}/index.html?post={encoded ID}`. To retain existing entry IDs, clients MUST encode the ID using UTF-8 form query encoding: ASCII letters, digits, `-`, `.`, `_`, and `~` remain literal; spaces become `+`; other bytes use uppercase `%HH` escapes. Use the same URL as the entry's stable identifier. Local media paths and leading-slash inline Markdown links in feed content resolve against the base URL with a trailing slash, including its configured site subpath. Absolute HTTP/HTTPS media URLs remain absolute. `mailto:` and fragment inline links retain their destinations. Clients MUST NOT rewrite these canonical links to the local preview address.

Feed content is an HTML `<article>` containing the full supported content blocks in source order, followed by links to the other valid members of its thread in source order:

| Block | Feed representation |
| --- | --- |
| `paragraph` | One or more `<p>`, heading or list elements according to section 4.1.3. |
| `quote` | `<blockquote>` containing safe inline Markdown and line breaks. |
| `code` | `<pre><code>` with a `language-...` class only when a non-empty language is supplied, literal escaped source, and only valid allowlisted token spans. Omitted/empty language remains unspecified. The displayed label is omitted. |
| `image` | Without a caption, an image inside a paragraph, with absolute `src` and escaped `alt`. With a caption, wrap the image in `<figure>` followed by `<figcaption>` containing escaped literal caption text and `<br>` for LF/CRLF line breaks. |
| `video` | A paragraph with a link to the absolute video URL; text is `alt` or the resolved `labels.video` (default `Video`). No embedded player or poster is required in feeds. With a caption, wrap the link in `<figure>` with `<figcaption>` using the same escaping and line-break rules as images; omit the paragraph wrapper. |
| `link` | A paragraph with a link to `url`; text is `title` or the URL. Rich preview metadata is not embedded in feeds. |

Related-post links use the same parent graph and missing-parent/cycle handling as the website. They exclude the current entry, use each related post's entry URL and summary as link text, and are labelled with the configured thread label. Single-member groups have no related-post paragraph. Preview options do not remove feed content.

An entry summary is the literal text of its first paragraph or quote when non-empty; otherwise its first image's `alt` or `labels.photoPost` (default `Photo post`); otherwise its first video's `alt` or `labels.videoPost` (default `Video post`); otherwise `labels.postBy`, substituting `{author}` with the feed author name (default `Post by {author}`). Summaries do not invent a title or strip Markdown from source text.

Clients MUST apply the Markdown parsing rules and conformance fixtures in sections 4.1.1–4.1.3, along with the same HTML escaping, token validation, and plain-code fallback as the website. Feed HTML must not contain externally supplied highlighting or preview HTML. RSS/XML must remain well formed even when source text contains XML characters or a CDATA terminator. Equivalent escaping and serialisation are acceptable; formatting whitespace between blocks or quote style need not be byte-identical across implementations. Whitespace in source text follows section 4.1.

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
        "alt": "A path winding towards the sea",
        "caption": "The coastal path just before sunset"
      },
      {
        "type": "video",
        "src": "assets/posts/weekend-walk-waves.mp4",
        "poster": "assets/posts/weekend-walk-waves-poster.jpg",
        "alt": "Waves rolling onto the beach",
        "caption": "An evening on the shore",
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
    "textScale": 1.1,
    "radiusScale": 0.5
  }
}
```

## 11. Acceptance Criteria For Client Implementations

These are requirements to test when implementing a client. They are not an existing NovaNet test suite.

| Area | Required verification |
| --- | --- |
| Every content type | Create, edit every supported field, reorder, and remove each of the six types, both alone and in mixed posts. Multiple images, videos, links, and snippets retain order and metadata. |
| Text and escaping | Quotes, Unicode, backslashes, multiline text, allowed inline Markdown, and literal HTML survive a save/load cycle. Unsupported markup is not represented as supported formatting. |
| Inline Markdown parity | Generated feed HTML and any independent paragraph/quote preview parser pass the shared fixtures in section 4.1.2, including opaque literal fallback, single-line boundaries, ASCII whitespace, escaped delimiters, plain labels, unsupported nesting/runs, Unicode combining characters, safe links, and feed URL resolution. |
| Post Markdown parity | Generated feed HTML and any independent paragraph preview pass the shared fixtures in section 4.1.3, including heading levels, list grouping and numbering, inline formatting, and literal fallback for indented or incomplete markers. |
| Highlighting | All nine token types and untyped segments render safely; token text exactly reproduces source. Code/language edits regenerate or remove tokens. Unknown languages and failed highlighting remain publishable as plain code. |
| Media | Local paths resolve within the completed site files; replacement uses coherent new references. Missing posters have an explained fallback. Playback is verified for documented browser targets. Shared assets remain after deletion. |
| Links | URL-only cards work, metadata can be corrected, and changed destinations do not retain stale metadata silently. Invalid link-block URLs are rejected. |
| Identity and order | IDs remain stable, dates are valid, source order survives edits, explicit reordering is honoured, and retrying a saved create does not duplicate it. Empty arrays remain valid after deleting the last post. |
| Threads | Root, follow-up, nested follow-up, detach, and reparent operations work. Cycles and missing new parents are rejected. Filters, depth order, grouped pagination, and pinned members match website behaviour. |
| Deletion | Leaf deletion, deleting a member with children, root deletion, and whole-thread deletion follow the declared policy. Confirmation describes splits, related links regenerate, and a stale operation cannot silently delete new work. |
| Previews | Automatic/none/first/all images and single/none code are handled per member, without truncating stored data or full detail/feed output. Chosen blocks can be included, excluded and returned to automatic, stay with their block when reordered, and match section 5.1 in prepared data. |
| Config | Every listed section can be edited without dropping unknown keys. Arrays replace in order; name-only identity saves an empty handle; resetting overrides and clearing values have the expected distinct effects. |
| Label templates | Visible/accessibility text, separate page/post navigation, optional locale plural variants, one-pass substitution, escaping and fixed OpenMoji attribution match the renderer. Wrap controls synchronise tooltip and accessible name. Feed fallback text and managed alternate titles use the saved labels. Unknown keys/unsupported saved placeholders survive unrelated edits. |
| Config effects | Site identity, profile links, assets, all feature flags, CSS strings, labels, mobile layouts, and OpenMoji attribution match the site's renderer. Fonts/favicons/head metadata update before the operation is complete. |
| Theme colours and migration | Every colour/shadow role changes its intended surfaces in dark and light previews, including all nine token classes and error/empty states. A 0.4.x upgrade preserves palette order and unrelated fields, reviews differing merged values, moves shadow keys, and prepares the new theme metadata. Unsupported theme models are preserved or editing is blocked. |
| Configuration preview | If supported, proposed settings render without changing saved site files; cancellation leaves them intact, and applying settings completes the normal config-save contract. |
| Configuration defaults | Partial configs show meaningful editor labels, affected elements and effective defaults/automatic relationships using rules for the site's exact supported version. Fixed fallbacks match the starter. Unset values and explicit overrides remain distinct. Unsupported versions or references never cause guessed defaults, data loss or materialisation of absent settings. No site-hosted reference is required. |
| File changes | Two editors changing different posts/settings can preserve both changes. Overlapping edits, deletion conflicts, reorder conflicts, and changed thread graphs are detected before replacing files. Derived output uses the final resolved data. |
| Generated feeds | Both formats match section 9 for metadata, entry IDs, dates, summaries, block content, escaping, tokens, related links, and valid empty feeds. Editing config or deleting posts updates all affected output. |
| Prepared post data, if supported | The prepared first page, older pages, filters and detail views agree with the canonical renderer. A post edit or deletion refreshes affected previews, threads and links without serving stale prepared data. Empty sites and sites using only the canonical files remain usable. |
| Pages, if supported | Create, edit, reorder, list, unlist and delete pages with every content type. A missing file is created on the first save. IDs stay fixed when titles change. Feeds and prepared post data are unchanged. |
| Managed HTML | Every config-managed head value updates correctly, including fonts and favicons. Unrelated markup and attributes survive. Missing managed targets produce an error or an explicit repair choice. |
| File completion | Asset preparation, generation, and file-write failures retain recoverable edits and cannot report completion with partial output. Retrying a save does not duplicate posts. |
| Static preview | The completed file set displays the intended feed, details, media, and configuration through an ordinary HTTP static-file server, without `update-site.py`, a GitHub Action, a build step, authentication, or deployment. Subpath hosting uses correct media and feed URLs. |
| Text-size editing | One control edits `theme.textScale` as a JSON number, and resetting it removes the key. Earlier starter sizes are cleared only with a text-size edit to a config that has no saved scale. Other individual sizes and unknown nested fields survive, and the owner is told which text does not follow the control. |
| Corner and shadow editing | One control edits `theme.radiusScale` and one set of controls edits the three shared shadow settings, with numbers saved as JSON numbers. Earlier starter values are cleared only with an edit to the matching shared setting on a config that has not saved one. Other individual values survive, and the owner is told which corners or shadows do not follow the controls. |
| Palettes | Choosing a palette saves its `id`, removes individual colours and the saved colour scheme, preserves unknown colour fields, and refreshes the managed theme colour. Listed colours equal to a palette show as that palette. Other colours show as custom and can be restored before saving. |
| Preservation | Round trips retain unknown post, block, and config fields; unsupported block types are retained or saving is blocked. Source/config edits leave customised HTML/CSS/JavaScript untouched except authorised generated head changes. |

## 12. Decisions For Client Implementation

The core static file formats above are already supported by NovaNet. Before building a particular client, choose and document its file import/export or in-place editing approach, metadata/feed generation implementation, first supported highlighter/language set, media conversion and size limits, and preview mechanism. Limits are client choices, not invented NovaNet schema restrictions. Generation MUST be implemented by the client or a client library; the future absence of `update-site.py` cannot leave any required output unspecified.

Use the thread-deletion default or document an explicit alternative as permitted in section 6.3. Optional enhancements include richer drafts, undo/history interfaces, and explicit media cleanup. Private working metadata stays outside the completed site files. Any later authentication or publishing features are separate integrations and do not change when these file-editing operations are complete.

The recommended Git-based update workflow is documented in [UPDATING.md](UPDATING.md). Implementing Git sync, product upgrades, or publishing is outside this client specification. Clients MUST retain unknown data and avoid assuming that every website always runs the newest NovaNet version.
