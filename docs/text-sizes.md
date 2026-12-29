# Text Sizes

NovaNet 0.7.0 retains the 0.6.0 separation of everyday text sizes from optional advanced overrides. The starter keeps the same appearance as 0.6.0. Fixed fallback values now match the starter, including both profile-heading expressions; review [partial-config upgrades](configuration-reference.md#upgrading-from-060). Settings live in `theme.fontSizes`; values are CSS font-size strings such as `18px`, `0.95rem` or `clamp(1rem, 2vw, 1.3rem)`.

NovaNet 0.8.0 adds the optional `mediaCaption` advanced size; existing configs need no changes. Caption colours reuse the existing post-text and inverse media-overlay roles.

## Primary Sizes

Start with these eleven settings. Missing settings use the defaults below.

| Key | Suggested client label | What changes | Default |
| --- | --- | --- | --- |
| `defaultText` | Default text | The body's inherited text size, used where no more specific size applies | `20px` |
| `defaultTextMobile` | Default text on phones | Inherited body text at widths up to 560px | `18px` |
| `profileHeading` | Profile name or handle | The main profile heading | `clamp(2.2rem, 3.7vw, 3.2rem)` |
| `profileHeadingMobile` | Profile name or handle on smaller screens | The heading when the profile sits above the feed, at widths up to 820px | `clamp(2.1rem, 11vw, 3.6rem)` |
| `profileBio` | Profile bio | The biography | `1.15rem` |
| `postText` | Post text | Feed text and opening text in detail views | `clamp(1.3rem, 2.6vw, 1.75rem)` |
| `postBody` | Longer post body | Text after the opening paragraph or quote in detail views, including continuation within a single saved block | `clamp(1.02rem, 1.7vw, 1.22rem)` |
| `supportingText` | Buttons, labels and details | Starting size for navigation, handles and the supporting sizes below | `1rem` |
| `code` | Code blocks | Monospaced code-block text, independently of inline code | `0.85rem` |
| `postEmoji` | Post emoji | Native post emoji text on wider screens | `3.15rem` |
| `postEmojiMobile` | Post emoji on phones | Native post emoji text at widths up to 560px | `2.55rem` |

`defaultText` is not a website-wide scale. `rem` units refer to the browser's root text size, not the body size; `em` units refer to the surrounding text size. Setting `defaultText` does not rescale the other roles. The profile heading remains capped at `2.2rem` and a single-word name/handle shrinks further when needed to fit. Smaller configured heading sizes are honoured.

The emoji settings change native emoji glyphs. With OpenMoji enabled, images fill a proportion of their fixed layout boxes; these font sizes do not resize that artwork or the boxes. Follow-ups have separate advanced native-emoji sizes. Gallery counts have their own independent default, even though it happens to equal the starter's phone emoji size.

## Advanced Overrides

Normally omit `overrides` entirely. Each key inside `theme.fontSizes.overrides` replaces one automatic size. Omitted keys keep following the primary settings. Changing a primary size updates its automatic dependants; an explicit override keeps its own value or CSS expression. An override affects size only: existing weights, line heights, layout and responsive rules remain.

In this table, “supporting text” means the resolved `supportingText` value. Percentages describe multiplication of that size, not literal CSS percentage values to save in JSON.

| Override | Suggested client label / affected text | Automatic default |
| --- | --- | --- |
| `navigationText` | Navigation and read-more text: filter controls, previous/next/back links and “More inside” | 100% of supporting text |
| `postHandle` | Post handles | 100% of supporting text |
| `profileLinks` | Profile links and location | 95% of supporting text |
| `paginationText` | Page numbers and post counts | 95% of supporting text |
| `postDate` | Post dates | 95% of supporting text |
| `linkTitle` | Link-preview titles | 105% of supporting text |
| `linkDescription` | Link-preview descriptions and website names | 92% of supporting text |
| `footerText` | Footer links and attribution | 90% of supporting text |
| `mediaCaption` | Photo and video captions in feed overlays and detail views | 90% of supporting text |
| `videoLabel` | Video placeholder text | 90% of supporting text |
| `pinnedLabel` | Pinned labels | 82% of supporting text |
| `codeLabel` | Code-block headings | 82% of supporting text |
| `feedLabel` | The “latest posts” section label | 78% of supporting text |
| `galleryCount` | Extra-image counts, such as “+2” | `2.55rem`, independent of emoji settings |
| `inlineCode` | Inline code inside paragraphs/quotes | `0.78em`, relative to the surrounding text |
| `followUpText` | Follow-up feed/opening text | 80% of `postText` |
| `followUpBody` | Longer follow-up body | 90% of `postBody` |
| `followUpHandle` | Follow-up handles | 88% of the resolved `postHandle` size |
| `followUpDate` | Follow-up dates | 88% of the resolved `postHandle` size, preserving the previous design; independently overridable |
| `followUpEmoji` | Follow-up native emoji | `1.55rem` |
| `followUpEmojiMobile` | Follow-up native emoji on phones | `1.4rem` at widths up to 560px |

For example, this partial configuration changes the common size, while giving dates and code headings their own sizes:

```json
{
  "theme": {
    "fontSizes": {
      "supportingText": "1.1rem",
      "overrides": {
        "postDate": "0.9rem",
        "codeLabel": "0.8rem"
      }
    }
  }
}
```

Delete an override to restore its automatic default. Do not save all the calculated defaults as explicit overrides: that would stop those sizes following future primary edits. Empty or invalid override values are ignored by the renderer; clients must validate edits and represent “Automatic” by removing the key, not by writing an empty string or `null`.

## Client Editing Requirements

Clients that support configuration editing MUST distinguish the eleven primary settings from **Advanced text sizes**. Primary settings MUST be presented first; overrides MUST be in a separate, labelled advanced section or editor, initially collapsed where the interface supports disclosure. A raw undifferentiated list is not sufficient.

Clients MUST explain which text each setting affects, support all documented overrides, show whether each advanced setting is automatic or overridden, and offer a reset-to-automatic action that removes only that key. They MUST NOT materialise missing overrides on ordinary saves. Resetting a primary setting removes its explicit value and restores the renderer default; it does not remove the owner's advanced overrides. Primary edits MUST retain overrides, unrelated settings and unknown fields, including unknown keys inside `overrides`.

Clients MUST retain valid CSS expressions they cannot represent with a slider, validate new values against CSS `font-size`, and preview automatic relationships, heading caps/fitting and the applicable desktop/phone layouts. They SHOULD use the suggested labels above or equally clear localised wording. Unsupported clients must preserve these settings or refuse the unsupported edit rather than flattening the model.

## Migrating From 0.5.x

This is an explicit implementation/config upgrade, separate from ordinary post or config saves. Read the old object before writing the new one: **`postBody` changes meaning**. It previously meant large feed/opening text; in 0.6.0 it means the smaller continuation body. Old names are not runtime aliases.

Preserve unrelated settings and unknown fields. For any omitted old value, use its 0.5.x renderer default when preserving the old appearance. The mappings below retain all formerly configurable visible sizes; optional overrides also separate several formerly coupled elements.

| Old key in `theme.fontSizes` | New key or action |
| --- | --- |
| `base`, `baseMobile` | `defaultText`, `defaultTextMobile` |
| `profileHeading`, `profileHeadingMobile` | Keep their values; the existing cap and fitting remain |
| `profileBody` | `profileBio` |
| `postBody` | `postText` |
| `postBodyLong` | New `postBody` |
| `control` | `supportingText`; omit `overrides.navigationText` unless separately desired |
| `meta` | `overrides.postHandle` when it differs from `supportingText`; follow-up handles/dates continue using 88% of that resolved value |
| `small` | Preserve in each of `overrides.profileLinks`, `paginationText` and `postDate` unless equal to 95% of `supportingText` |
| `badge` | Preserve in each of `overrides.pinnedLabel` and `codeLabel` unless equal to 82% of `supportingText` |
| `feedLabel` | `overrides.feedLabel` unless equal to 78% of `supportingText` |
| `linkPreviewTitle` | `overrides.linkTitle` unless equal to 105% of `supportingText` |
| `linkPreviewMeta` | `overrides.linkDescription` unless equal to 92% of `supportingText` |
| `footer` | Preserve in each of `overrides.footerText` and `videoLabel` unless equal to 90% of `supportingText` |
| `code`, `postEmoji`, `postEmojiMobile` | Keep their values |
| Previous gallery count (taken from `postEmojiMobile`) | Preserve the old resolved value in `overrides.galleryCount` unless it equals `2.55rem`. Afterwards it is independent of emoji settings. |
| `feedHeading` | Remove; no replacement. The supplied pages never used this optional `h2` styling. Owners using custom `.feed-heading h2` markup must provide their own heading styles. |

Only omit an override when equality is established. Do not guess equivalence between arbitrary CSS expressions; keeping an explicit old value is safe. Remove only recognised migrated old keys as part of the completed upgrade. Custom stylesheets using renamed/removed `--font-size-*` properties must update their references to the current declarations in `site/style.css`.

The starter and default demo need no advanced overrides. The alternate demo demonstrates preserving its distinct sizes using overrides, including the old gallery count. The initial starter config is deliberately migrated for this contract change; existing owners migrate their own config rather than replacing it with that starter.

No HTML mount changes, post-data migration, metadata refresh or feed regeneration are required for this change alone. Adoption must include the new `script.js`, `style.css` and `VERSION` as well as the migrated config. Feed readers continue to choose their own presentation.
