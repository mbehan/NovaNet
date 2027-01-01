# NovaNet Changelog

NovaNet and its client application specification share a release version. Each `vX.Y.Z` tag preserves the implementation and specification together. See [Versioning](README.md#versioning) for the release policy.

## 1.0.0 — 1 January 2027

- Add bold and combined bold italic using double and triple asterisks.
- Add headings from `#` through `######` and flat ordered and unordered lists to post paragraph text. Heading and list-item text uses the existing inline syntax for emphasis, links and code. Quotes and profile bios continue to use inline syntax only.
- Render the same syntax in post cards, detail pages, RSS and JSON Feed. Add shared conformance examples for clients and a demo post.
- Limit website feed cards to the first prose paragraph within a selected Text block, including any leading headings. If a list comes first, show its first item. The card indicates when there is more to read.
- Use the smaller continuation text size and full card width after the opening paragraph in a detail view, including when the opening and continuation are in one Text block.
- Add `theme.textScale`, one number that makes all website text larger or smaller in proportion. The starter now uses it in place of the list of individual sizes, with the same appearance. Sizes in `theme.fontSizes` remain available for hand editing and replace the scaled defaults.
- Add `theme.radiusScale`, one number that makes all corners rounder or squarer in proportion, from `0` for square corners.
- Add `theme.shadowScale`, `theme.shadowColor` and `theme.shadowDirection`, which set the size, colour and direction of every shadow together.
- Use the new corner and shadow settings in the starter in place of the individual lists, with the same appearance. Values in `theme.radii` and `theme.shadows` remain available for hand editing and replace the shared settings. An invalid individual corner or shadow is now ignored.
- Add `theme.palette`, a choice of 12 colour palettes, light and dark. Each sets every colour, the post cards and the browser's light or dark scheme. The starter uses `confetti`, which has the same appearance as before, in place of the individual colours. Values in `theme.colors`, `theme.postBackgrounds` and `theme.colorScheme` remain available for hand editing and replace the palette's. An invalid individual colour is now ignored.
- Add [pages](docs/pages.md): standalone content in an optional `pages.json`, using the same content blocks as posts. Pages open at `?page=` followed by their `id` and stay out of the feed. Each page can choose to appear in a new list in the profile area.
- Show the emoji used on the site as categories in the profile area, most used first. Choosing one filters the feed like the emoji on a post, and choosing it again clears the filter. The categories appear when `features.filterByEmoji` and `features.postEmoji` are on and the site uses at least two emoji.
- Add `icons` to the prepared first page, so the homepage can show the categories without loading the archive index.
- On smaller screens, fold the lists of pages and categories behind one button, closed at first, so posts start higher up.
- On larger screens, let a profile taller than the window scroll with the page until its end is in view.
- Add `features.hideProfile`, which hides the profile photo, name, bio, location and links, and `features.hideNavigation`, which hides the lists of pages and categories. Both are off by default and work separately. When nothing is left in the profile area, the posts use a single centred column.
- Let a post choose exactly which of its blocks the feed shows, up to the whole post, by marking them with `"preview": true`. Chosen blocks appear in full, and the card shows “More inside” when any are left out. Posts without marks keep their automatic preview.
- Return to the right page of the feed after changing from one emoji filter to another.
- Require clients that edit configuration to offer a choice of palettes, one text-size control, one corner control and one set of shadow controls. Individual controls are now optional. The configuration reference moves to format 2 to describe these defaults.

**Migration:** Existing HTML, configuration, and post data can be used as-is. Saved colours and values in `theme.fontSizes`, `theme.radii` and `theme.shadows` keep their current appearance and do not follow the new shared settings. To use the shared settings, remove the values you have not customised, following the upgrade steps for [colours](docs/theme-colours.md#moving-from-09x), [text sizes](docs/text-sizes.md#moving-from-09x) and for [corners and shadows](docs/corners-and-shadows.md#moving-from-09x). A Git merge may remove unchanged starter values from a personal config; the website keeps the same appearance. If `config.json` conflicts in a merge, keep your own version. Clients must support reference format 2 before using the 1.0.0 reference. Review existing text that uses double or triple asterisks, or starts a line with a heading or list marker. Regenerate RSS and JSON Feed with the updated helper or a conforming client where the new syntax changes the rendered text. Prepared post data needs no regeneration for this change alone. Regenerating it adds the new `icons` field; until then the homepage also loads `posts-index.json` to show the categories. To leave the categories out, turn off `features.filterByEmoji`. Pages are optional: a website without `pages.json` looks the same as before. Copy the starter's empty `pages.json` or let a client create the file with the first page. Existing HTML pages keep working.

## 0.9.0 — 29 November 2026

- Add optional prepared post data. The homepage can render from its first-page file. Older pages and emoji filters use an archive index and preview chunks, and post details load the selected thread's full content.
- Keep `posts.json` as the canonical archive and fallback. Add the optional generation contract to the client specification and provide sample files in the demos.

**Migration:** Existing sites can adopt the shared renderer with their existing files. Prepared data is opt-in. On an opted-in site, regenerate it alongside post edits or explicitly disable it by removing both entry files. See [Prepared Post Data](docs/prepared-post-data.md).

## 0.8.0 — 15 November 2026

- Add optional plain-text `caption` strings to image and video blocks. Existing uncaptained posts retain their markup and appearance. A feed post containing exactly one image or video shows its caption as an overlay; galleries and mixed-content feed previews omit captions. Detail views show captions beneath each media item.
- Reuse semantic post/inverse colours and supporting text, with optional advanced `theme.fontSizes.overrides.mediaCaption` (90% of supporting text). No starter-config changes are required.
- Require clients that create or edit image/video blocks to support caption editing and preservation separately from alternative text. Generated RSS and JSON Feed HTML includes captions with semantic figures, escaped text and line breaks.

**Migration:** No HTML changes, post-data migration or config changes are required. Captions are opt-in. When adding, changing or removing captions, regenerate both feeds with a conforming client or the matching helper. Sites with no captions need no feed regeneration for this feature. Upgrade clients before authoring captions; preserve unknown fields when using older clients.

## 0.7.0 — 8 November 2026

- Add a versioned, machine-readable configuration reference alongside the client specification. Describe all supported settings with friendly labels, affected elements, types, omitted-key defaults, automatic relationships, starter choices, template placeholders and primary/advanced grouping. Keep it outside the deployable website; clients may bundle or retrieve the matching tagged reference.
- Require config editors to explain missing settings using the installed release's rules, distinguish explicit choices from automatic/default/unset values and preserve absent keys during unrelated edits. Recommend **Buttons and badges** for the `control` role in editor UIs.
- Complete the starter's fixed settings by including all 48 base labels, without changing their wording or the starter's appearance. Keep advanced text sizes and optional extra plural forms absent so their automatic behaviour remains intact. Add a development-only reference consistency check.
- Align omitted fixed defaults with the complete starter: site/profile placeholders, empty handle, profile/favicon assets, font stylesheet/family, heading expressions and ten-colour post palette. Apply the same omitted-key rules in metadata/feed preparation while preserving explicit empty choices.

**Updating from 0.6.0:** Preserve personal configs, including omitted keys and customised labels; do not replace or expand them with the starter. No structural HTML or post-data changes. Omitted fixed settings now use starter values; missing/empty/unusable palettes use the complete starter palette rather than a single yellow. Follow the [partial-config upgrade table](docs/configuration-reference.md#upgrading-from-060): explicitly save the old effective value wherever the old fallback should remain, and save empty values to keep omitted optional profile fields/assets/fonts hidden. In particular an omitted handle now follows the name, while an omitted name takes the starter name; check feed author choices too. Refresh managed HTML and both feeds when changed fallback-dependent output is affected. Fully explicit 0.6.0 configs with unchanged output need no regeneration. Existing forks merging upstream may encounter config conflicts from added labels: keep the owner's values and deliberate omissions. Starter expansion is an intentional exception to the fixed-personal-file policy for this release. The reference first ships in 0.7.0; clients must not use it as the rules for older releases. Earlier colour, text-size and label migrations still apply when upgrading from older versions.

## 0.6.0 — 7 November 2026

- Separate text sizes into eleven primary settings with user-facing profile, bio, post, code and emoji names, plus optional advanced overrides. Derive supporting sizes from the primary values while preserving the starter's appearance.
- Allow independent overrides for profile links, pagination, dates, pinned/code labels, footer/video labels, link previews, inline code and follow-up text/native emoji. Give gallery counts their own `2.55rem` default, independent of emoji settings. Remove unused `feedHeading` styling/configuration.
- Require text-size editors to distinguish primary and advanced settings, explain affected text, preserve automatic defaults and explicit overrides, and offer reset-to-automatic. Migrate both demos while retaining their existing sizes.
- Make remaining visible interface wording, accessibility descriptions, plural counts, relative dates, media fallbacks and generated feed/head titles configurable through plain-text label templates. Keep existing English defaults. Separate page/post navigation, remove unused `threadReply`, and synchronise the wrap button's tooltip and accessible name.

**Updating:** Required config migration from 0.5.x: follow [Text Sizes](docs/text-sizes.md#migrating-from-05x), preserving personal values and unknown fields. Snapshot the old object: old `postBody` becomes `postText`, while old `postBodyLong` becomes new `postBody`. Preserve distinct supporting sizes and the previous gallery count with optional overrides. Old names are not aliases. Custom CSS using old `--font-size-*` variables needs corresponding updates; custom `.feed-heading h2` markup needs owner-supplied styles. No required HTML mount changes or post-data migration. Follow the [label upgrade notes](docs/labels.md#upgrading-to-060) to preserve customised pagination and mount accessibility wording. Newly added labels are optional; default generated output is unchanged. Custom generated-output labels require managed metadata and feed regeneration. The initial starter config is intentionally migrated for this contract change; do not replace owners' configs with it. The 0.5.0 colour migration also applies to upgrades from 0.4.x.

## 0.5.2 — 5 November 2026

- Match the attribution-to-opening-text spacing in short and multi-block detail cards at `0.45rem`, including follow-ups and narrow screens. Keep the usual spacing between later blocks and preserve top-aligned emojis.
- Keep spare height from a tall emoji below short intro text, rather than stretching the attribution row.

**Updating:** No required HTML changes, config/data migrations or feed regeneration from 0.5.0/0.5.1. The 0.5.0 theme migration still applies to upgrades from 0.4.x.

## 0.5.1 — 5 November 2026

- Restore top-aligned emojis in multi-block detail cards, matching shorter posts. Keep later content blocks spanning the full inner width. Apply the alignment to thread roots and follow-ups.

**Updating:** No required HTML changes, config/data migrations or feed regeneration from 0.5.0. The 0.5.0 theme migration still applies when updating from 0.4.x.

## 0.5.0 — 5 November 2026

- Complete release publication by pushing and verifying both repositories’ release branches and matching annotated tags. Create GitHub release pages only when explicitly requested; keep release and migration notes in the product changelog and template annotated tag.
- Link manual downloads to repository tags so source archives remain available without release pages.
- Show each follow-up’s own post emoji, including the usual feed filter control, instead of a fixed thread icon. Remove the horizontal divider before follow-up cards in feed and detail views.
- Let later blocks in multi-block detail cards span the full inner width, with the emoji vertically centred beside the opening paragraph alone. Apply the layout to thread roots and follow-ups while preserving feed previews.
- Consolidate colour configuration into semantic page, post and inverse surface/text roles. Make code, syntax colours, tints, shadows, selection and all rendered card states configurable; derive secondary colours from those roles. Rename the ordered palette to `theme.postBackgrounds` and move box shadows to `theme.shadows`.
- Apply the selected theme before loading posts, support CSS colour formats in reply tints, and discard stale session/URL colour hints that are outside the active palette. Update starter/demo configs and client requirements.

**Updating:** Required config migration: follow the [old-to-new theme mapping](docs/theme-colours.md#moving-from-04x), preserving personal settings and reviewing any distinct values that now share a role. Clients must support the 0.5.0 model before upgrading or editing these theme settings; old names are not aliases. Refresh managed HTML metadata so `theme-color` uses `theme.colors.pageBackground`. No structural HTML changes or feed regeneration are required for these changes. Do not replace personal configs or media with the starter. The initial starter config and its managed theme-colour value are intentionally migrated for the new contract.

## 0.4.5 — 4 November 2026

- Use the supplied JPG silhouette as the starter website's profile image. Remove the superseded SVG placeholder.

**Updating:** No required HTML changes, data migrations, or feed regeneration. This pre-rollout starter-asset refresh changes the initial config, adds `assets/site/profile-placeholder.jpg`, and removes the old SVG. There are no deployed users requiring migration. Shared rendering and styling are unchanged.

## 0.4.4 — 4 November 2026

- Make **Use this template → Create a new repository** on `novanet-template` the standard setup path, creating an independent website repository. Align setup, client, welcome-page, and maintenance guidance.
- Direct template-created repositories to copy-based release updates. Retain Sync fork and tagged-merge instructions for existing forks, and include independent template-created sites in release validation.

**Updating:** Documentation and repository welcome-page patch. The only change within the deployable website is `VERSION` moving to `0.4.4`; the template receives the same version and tag. No required website HTML changes, post/config migrations, or feed regeneration. Existing sites retain their layout, history, and update path.

## 0.4.3 — 18 October 2026

- Make forking `novanet-template` the standard way to start a website. It distributes the released website files at its repository root, starting with a matching `v0.4.2` tag. Describe forking or cloning the main product repository as an advanced/developer option.
- Require matching template synchronisation, annotated tags, release notes, and publication checks for future product releases. Clarify website-root selection for clients and preserve the update path for existing product forks.
- Keep template tags and `VERSION` aligned with every product release, including documentation-only patches.

**Updating:** Distribution and documentation patch; the only change within the deployable website is `VERSION` moving to `0.4.3`. No required website HTML changes, post/config migrations, or feed regeneration. Existing sites keep their current layout and upstream.

## 0.4.2 — 17 October 2026

- Document copying the complete `site/` folder from a release as a first-class setup path, alongside forking or cloning. No Git or GitHub account is required for a copied website.
- Explain setup, standalone metadata/feed preparation, previewing, and updates for copied websites while preserving personal files and custom HTML.
- Clarify that clients may optionally create new sites by bundling a supported release's `site/` folder or offering repository cloning. Clients working only with existing sites can still conform to the specification.

**Updating:** Documentation and repository welcome-page patch. No required website HTML changes, post/config data migrations, or feed regeneration. Shared website rendering and styling are unchanged; initial personal files remain fixed upstream.

## 0.4.1 — 15 October 2026

- Stop assuming Swift for code blocks with an omitted or empty language. Show the supplied label, otherwise the language, otherwise the generic heading “Code”.
- Omit language-specific HTML attributes in the website and generated feeds when the language is unspecified. Keep syntax highlighting independent of these fields.
- Clarify that clients should supply a language and may supply a display label.

**Updating:** No required HTML changes or post/config data migrations. If any code blocks omit `language` or use an empty value, regenerate **both feeds** to remove the previous assumed Swift class. Add an explicit `language` only when it accurately describes the code. Initial personal files remain fixed upstream.

## 0.4.0 — 15 October 2026

- Replace recursive inline Markdown with a small dependency-free grammar for single-asterisk emphasis, plain-label inline links, and single-backtick code. Apply the same rules to paragraphs, quotes, and profile bios.
- Keep formatting within one line. Underscores, bold, repeated delimiter runs, nesting, image syntax, and invalid expressions remain literal rather than partially formatting their contents.
- Decode explicit punctuation escapes in valid text expressions, preserve literal inline code, support balanced parentheses in link destinations, and retain HTML escaping and the safe-protocol allowlist.
- Use only ASCII whitespace for delimiter checks and trimming, with LF and CR as expression boundaries. Unicode text and combining marks retain their source characters.
- Document the decision and provide 114 shared conformance examples for browser and independently implemented client parsers. Keep client-side code highlighting responsibilities unchanged.

**Updating:** No required HTML changes or JSON-shape migration. Review paragraph/quote text and profile bios: `_emphasis_` is now literal, link labels are plain text, and multiline or nested expressions no longer format. Rewrite any formatting you want to retain using the supported grammar, then regenerate **both feeds**, even when source data is unchanged. Clients must support 0.4.0's grammar before preparing output for this release. Initial personal files remain fixed upstream.

## 0.3.2 — 14 October 2026

- Specify the lightweight inline Markdown parser's exact rules and add shared source/HTML conformance fixtures for website and client implementations.
- Match the feed helper's Markdown whitespace checks and destination trimming to the browser, including U+FEFF, U+0085, and U+001C–U+001F.

**Updating:** No required HTML changes or post/config data migrations. Regenerate feeds if paragraph or quote text contains these characters near emphasis delimiters or link-destination boundaries.

## 0.3.1 — 13 October 2026

- Remove deployment-specific references and guidance. Treat consumer sites as independent projects using the standard update paths; build product release fixtures from NovaNet releases and fictional site data.

**Updating:** Documentation-only patch. No required HTML changes, post/config data migrations, or feed regeneration.

## 0.3.0 — 13 October 2026

- Remove the demo-maintenance and GitHub Pages publishing Actions. Demo output is prepared and reviewed locally; hosting setup and publishing belong to external tooling or the chosen host.
- Document how to combine changes on a release branch, when separate feature branches help, and the agent requirement to agree release scope and branching before editing files for a new feature.
- Narrow the desktop sidebar to the profile photo's width plus its existing padding and border, with the photo filling the inner width.
- Cap profile headings at `2.2rem`. Identities without whitespace stay on one line and shrink further when needed to fit; smaller configured heading sizes remain supported.
- Move configured RSS and JSON Feed links to a footer row of text links, with compact OpenMoji attribution. Keep the location badge and other profile links in the sidebar; existing config needs no migration.
- Keep the mobile profile photo to the left of the handle, bio, and details at every width, with both columns aligned to the top. Scale the photo down on narrower screens; profiles without a photo use the full card width.
- Label filtered counts as “post” or “posts” instead of “feed item” or “feed items”.

**Updating:** Sites using the supplied Pages workflow need their own publishing integration before adopting this release. No required HTML changes, post/config data migrations, or feed regeneration. Feed links remain configured in `profile.links`; single-word profile headings now fit one line and heading sizes are capped at `2.2rem`. Refresh changed demo inputs locally with `python3 scripts/update-site.py --site-dir demo` during development.

## 0.2.0 — 12 October 2026

- Put the complete deployable website in `site/`: page, shared renderer/styles, version, icons, initial config, empty posts/feeds, and profile/favicon assets. Forks personalise that folder and deploy its contents, without copying starter files or editing paths.
- Keep a friendly static welcome page at the repository root, linking to the site, both demos, and setup guidance when someone opens or hosts the whole repository.
- Keep initial personal files fixed upstream after release so ordinary shared updates preserve each fork's settings, posts, HTML, generated output, and media. Shared rendering and styling remain in JavaScript and CSS.
- Keep examples outside deployment in `demo/`. Replace the sandbox with an alternate demo using the same sample posts and shared code in `site/`.
- Refresh sample copy to explain all six content blocks in a light, generic voice. Both demos use a generated fictional portrait; the initial site has obvious placeholder text and a simple silhouette ready to replace.
- Replace the personal favicons in the site and both demos with OpenMoji's globe with meridians, including PNG, ICO, and Apple touch sizes with licence credits.
- Focus the README on the intended companion iOS app workflow. Optional hand-editing and script instructions live in `MANUAL_EDITING.md`.
- Document Sync fork as the normal update path, tagged merges as an alternative, and `main` as the branch for completed releases. Required HTML contract changes need breaking releases and explicit instructions.
- Resolve shared OpenMoji assets relative to the renderer so demos and subpath pages use the same icons.
- Default the temporary updater to `site/`, with `--site-dir` for demos or other website folders. Limit the maintenance Action to demo output.
- Add an optional GitHub Pages workflow that uploads only `site/`, without a build or generation step. Any static host can serve the same completed folder.
- Keep all existing media; unused-media pruning and the NovaNet licence decision remain deferred.

**Setup:** Personalise `site/config.json` and prepare metadata and feeds for your public URL. Publish the contents of `site/`, not the repository root. See the [README](README.md#get-started-quickly) and [manual guide](MANUAL_EDITING.md#setup). The app workflow is still in development.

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
