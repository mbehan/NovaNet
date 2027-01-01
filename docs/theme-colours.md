# Theme Colours

Set `theme.palette` in `config.json` to choose the colours for your whole website:

```json
{
  "theme": {
    "palette": "seaside"
  }
}
```

A palette sets every colour, the post cards, code highlighting and the light or dark scheme. Leaving the setting out, or using an unknown name, gives `confetti`.

| `theme.palette` | Name | Scheme | Appearance |
| --- | --- | --- | --- |
| `confetti` | Confetti | Dark | Charcoal with a cheerful mix of pastel cards. Playful, friendly and colourful. |
| `midnight` | Midnight | Dark | Deep navy with icy blue, periwinkle and lilac cards. Calm, cool and technical, like a night sky. |
| `forest` | Forest | Dark | Dark evergreen with moss, sage, honey and clay cards. Natural, earthy and outdoorsy. |
| `ember` | Ember | Dark | Dark cocoa with apricot, coral and golden cards. Warm, cosy and autumnal, like firelight. |
| `arcade` | Arcade | Dark | Near-black violet with hot pink, aqua, lemon and lime cards. Neon, energetic, retro and futuristic. |
| `graphite` | Graphite | Dark | Black and grey throughout, with dark cards and light text. Minimal, sleek, serious and understated. |
| `linen` | Linen | Light | Warm cream with wheat, sage, rose and soft blue cards. Relaxed, literary and handcrafted, like good paper. |
| `seaside` | Seaside | Light | Pale sky with sea blue, sand, foam and coral cards. Fresh, breezy and bright, like a summer beach. |
| `meadow` | Meadow | Light | Soft leafy white with lime, buttercup, mint and peach cards. Fresh, optimistic and springlike. |
| `blossom` | Blossom | Light | Blush white with pink, peach, lilac and rose cards. Soft, romantic and gentle. |
| `sherbet` | Sherbet | Light | Vanilla with bright raspberry, mango, mint, sky and grape cards. Bold, zesty, fun and summery. |
| `gallery` | Gallery | Light | White with pale grey cards and black text. Clean, modern, minimal and professional. |

Every palette keeps at least 4.5:1 contrast for text, including muted text and text on tinted backgrounds.

Shadows have their own colour. See [Rounded Corners And Shadows](corners-and-shadows.md).

## Setting Individual Colours

For finer control, edit `config.json` by hand and add values to `theme.colors`, `theme.postBackgrounds` or `theme.colorScheme`. A value you set there replaces the palette's, and the rest still come from the palette. Delete a value to follow the palette again. An empty or invalid colour is ignored. This example uses Seaside with a different accent and a single card colour:

```json
{
  "theme": {
    "palette": "seaside",
    "colors": {
      "accent": "#8a3ffc"
    },
    "postBackgrounds": ["#ffffff"]
  }
}
```

`theme.postBackgrounds` replaces the whole list of card colours. `theme.colorScheme` is a `light` or `dark` hint for browser controls such as scrollbars. Set it only when your own colours change a light palette to dark, or the reverse.

Colours belong to semantic surfaces rather than individual widgets. All presentation colours in the deployable renderer and stylesheet come from these values, their derived tints, or inheritance. Literal colours remain only in the palettes and the matching pre-load CSS fallbacks for `confetti`. To define your own scheme, set all the values below together and check each text and background pair.

## Backgrounds And Their Text

| Config value | Where it is used | Text used on it |
| --- | --- | --- |
| `theme.colors.pageBackground` | Page, viewport underlay, managed browser theme colour | `pageText` |
| `theme.colors.surfaceBackground` | Profile panel | `pageText` |
| `theme.colors.controlBackground` / `controlHoverBackground` | Profile links, location badge, navigation, filter and pagination controls | `pageText` |
| `theme.postBackgrounds` | Ordered background palette for post cards; the first colour also backs missing, empty-filter and load-error cards | `postText` |
| `theme.colors.postSurfaceBackground` | Tint source for emoji buttons, pinned badges, link previews and follow-up cards | `postText` |
| `theme.colors.inverseBackground` | Inline code, code panels and media-overlay background source | `inverseText` |
| `theme.colors.accent` | Footer hover/focus, selection background and native control accent | `pageBackground` on selected text; the accent itself is shown against the page elsewhere |

`pageText` and `inverseText` deliberately remain separate even though their starter values match. In the light demo, page text is dark and code/overlay text is light. The post palette likewise needs its own `postText`: changing the page to a dark or light design must not silently change the contrast on coloured post cards.

`surfaceBackground` and `controlBackground` remain separate. They match in one example but represent different surfaces and differ in the starter design. Authors should check `pageText` against both, and `postText` against every palette entry and its surface/reply tints.

## Derived Colours

These shared design rules avoid separate config fields for every faint line or label. Percentages are fixed layout/style rules; their colour inputs are configurable.

| Appearance | Rule |
| --- | --- |
| Secondary page text | `pageText` at 68% opacity |
| Page/panel/control borders | `pageText` at 14% opacity |
| Dates, quotes, pinned labels, read-more, detail media captions and link-preview secondary text | `postText` at 72% opacity |
| Follow-up/link-preview borders | `postText` at 16% opacity |
| Emoji, pinned and link-preview backgrounds | `postSurfaceBackground` at 38% opacity |
| Hovered/focused emoji background | `postSurfaceBackground` at 58% opacity |
| Follow-up card background | 86% parent card colour mixed with 14% `postSurfaceBackground` |
| Code labels | `inverseText` at 76% opacity |
| Code borders and wrap-button hover/pressed background | `inverseText` at 14% opacity |
| Code-label background | `inverseText` at 6% opacity |
| Media overlays | `inverseBackground` at 82% opacity, with `inverseText` |
| Post and code focus rings, play triangle and wrap icon | Inherit the relevant surface's text colour |
| Pinned-card outline | `postSurfaceBackground` |
| Page scrollbar | `pageText` on `pageBackground` |
| Code scrollbar | `inverseText` on `inverseBackground` |

Opacity rules use `color-mix(in srgb, <configured colour> <percentage>, transparent)`. Reply tints also use CSS `color-mix`, so named colours, RGB/HSL, alpha values and custom properties work without a separate hard-coded white fallback.

## Code Highlighting And Shadows

Five syntax roles cover the nine allowlisted token types without duplicating identical settings:

| `theme.colors` key | Token classes |
| --- | --- |
| `syntaxKeyword` | `keyword`, `call`, `property` |
| `syntaxType` | `type` |
| `syntaxLiteral` | `string`, `number` |
| `syntaxComment` | `comment` |
| `syntaxMeta` | `dotAccess`, `preprocessing` |

Check each syntax colour against `inverseBackground`. Untyped text and plain-code fallback use `inverseText`. These settings change presentation, not the token schema or highlighting algorithm.

`theme.shadowColor` colours every shadow, alongside `theme.shadowScale` and `theme.shadowDirection`. Its opacity applies to the strongest shadow, and lighter shadows use a fixed share of it. Optional CSS box-shadow strings in `theme.shadows` replace individual shadows, including their colours. [Rounded Corners And Shadows](corners-and-shadows.md) lists the defaults and where each shadow appears.

## Client Editing Requirements

Clients that support configuration editing MUST offer a choice of palettes. Individual colours are intended for hand editing, so clients need not offer controls for them. Section 8.4 of the [client specification](../CLIENT_APPLICATION_SPEC.md#84-theme-settings) has the full requirements.

## Moving From 0.9.x

Your website keeps its current colours without any config changes. Earlier starters listed every colour, and those saved values replace the palette's. To use a palette, remove `theme.colors`, `theme.postBackgrounds` and `theme.colorScheme`, then add `theme.palette`. The earlier starter's colours are the `confetti` palette.

Unlike text sizes, corners and shadows, a palette rarely suits a mixture of old and new values, so remove all the individual colours together unless you mean to keep one. Refresh the managed page metadata afterwards, because the browser theme colour follows the page background. No HTML structure, post-data or feed changes are needed.

## Moving From 0.4.x

This is a config-contract change. Clients must support the new model before editing or preparing a 0.5.0 website. Migrate the owner's existing config; do not replace it with the starter or either demo. Preserve every unrelated setting and unknown field. The renderer does not treat old colour names as aliases.

| Previous setting | New setting or action |
| --- | --- |
| `theme.colors.background`, `backgroundDeep` | `theme.colors.pageBackground`. Start with `background`; the page and viewport underlay now share it. Review any deliberately different old underlay. |
| `theme.colors.panel`, `profilePanel` | `theme.colors.surfaceBackground`. Use explicit `profilePanel`, otherwise `panel`. The old generic panel variable had no separate visible use. |
| `theme.colors.text`, `controlText` | `theme.colors.pageText`. Start with `text`; review any deliberately different old control text. |
| `theme.colors.muted`, `line` | Remove after review; now derived from `pageText`. Custom stylesheet overrides can provide a specialised treatment if needed. |
| `theme.colors.postText`, `accent`, `controlBackground` | Keep these keys and values. |
| `theme.colors.controlBackgroundHover` | `theme.colors.controlHoverBackground` |
| `theme.colors.mediaOverlayBackground` | Choose `theme.colors.inverseBackground` for both code and overlays. An old alpha overlay should be reviewed as an opaque base: the renderer applies overlay opacity. The starter uses `#16181b`. |
| `theme.colors.mediaOverlayText` | `theme.colors.inverseText`, shared with code text. |
| `theme.colors.shadow` | `theme.shadows.surface` |
| `theme.colors.postShadow` | `theme.shadows.post` |
| `theme.colors.postHoverShadow` | `theme.shadows.postHover` |
| `theme.postColors` | `theme.postBackgrounds`, retaining array order |
| Previously fixed white tints | Set `theme.colors.postSurfaceBackground`; the starter uses `#ffffff`. |
| Previously fixed syntax colours | Set the five `syntax*` keys above, or remove overrides to use renderer defaults. |
| Previously fixed small shadows | Set `theme.shadows.content`, or omit it to follow the shared shadow settings. |

Where merged values differ, clients must show the effect or request an explicit choice; they must not silently discard a distinct owner value. Remove migrated old keys only as part of an explicit, completed version upgrade. Ordinary post/config saves are not permission to upgrade a site's implementation or rewrite its theme model. A client that cannot interpret the installed model must preserve it or refuse the unsupported edit.

Missing keys use the chosen palette. Missing, empty or unusable `postBackgrounds` reset to the complete ten-colour starter palette in 0.7.0; see the [partial-config upgrade notes](configuration-reference.md#upgrading-from-060). A saved one-colour palette stays uniform. An owner who wants a different fallback sets a non-empty palette. There is no per-post saved colour. Session colours and colour hints in detail URLs are accepted only from the active palette, so older cached colours cannot override a new theme.

Previously, the fallback was a single yellow background.

After migration, refresh managed metadata with a conforming client or the matching release's `scripts/update-site.py --site-dir /path/to/website`. The browser theme colour now uses `pageBackground`, falling back to `#292a2b` when omitted. No new HTML mounts or structural edits are required. Feed markup does not embed theme colours and needs no regeneration for this change alone. When using the helper, review its complete output as usual.

## Scope Of The Audit

The audit covers `site/style.css`, generated cards and inline styles in `site/script.js`, the config defaults/starter, both demos, managed `theme-color` metadata and the feed helper. It includes normal, hover/focus, pinned, reply, syntax-token, missing-post, empty-filter and load-error states. The configured theme is applied before loading posts so post-load failures also use the selected colours.

The repository-root welcome page is a separate static product landing page and does not load website config. Media pixels, profile/favicons and vendored OpenMoji artwork are content assets: replace/select the asset to change those colours. Native video controls, native emoji and other browser/OS chrome may use platform colours; `theme.colorScheme` supplies the browser's light/dark hint. Feed readers choose their own presentation. These are not extra fixed colours emitted by NovaNet's theme code.
