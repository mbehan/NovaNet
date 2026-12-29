# Text Sizes

Set `theme.textScale` in `config.json` to make all the text on your website larger or smaller:

```json
{
  "theme": {
    "textScale": 1.1
  }
}
```

`1` is the standard size, `0.9` is 10% smaller and `1.2` is 20% larger. Every size changes by the same proportion, so headings, posts and labels keep their relationship on desktop and phones. Use a plain number, without quotes or a percent sign. Values from `0.8` to `1.4` suit the standard layout. Leaving the setting out, or using anything other than a positive number, gives the standard size.

Text scaling does not change spacing, photos, OpenMoji artwork or the boxes around emoji. A single-word name or handle still shrinks when needed to fit the profile panel.

## Setting Individual Sizes

Most websites only need `textScale`. For finer control, edit `config.json` by hand and add individual sizes to `theme.fontSizes`. Values are CSS font sizes such as `18px`, `0.95rem` or `clamp(1rem, 2vw, 1.3rem)`.

A size you set here is used exactly as written. It replaces the scaled default and does not change with `textScale`. Sizes you leave out keep following the scale. In this example the website's text is 10% larger, while code blocks and dates stay at fixed sizes:

```json
{
  "theme": {
    "textScale": 1.1,
    "fontSizes": {
      "code": "0.85rem",
      "overrides": {
        "postDate": "0.9rem"
      }
    }
  }
}
```

Delete a size to return it to automatic. An empty or invalid size is ignored.

### Main Sizes

| Key | Suggested client label | What changes | Default at scale 1 |
| --- | --- | --- | --- |
| `defaultText` | Default text | The body's inherited text size, used where no more specific size applies | `20px` |
| `defaultTextMobile` | Default text on phones | Inherited body text at widths up to 560px | `18px` |
| `profileHeading` | Profile name or handle | The main profile heading | `2.2rem` |
| `profileHeadingMobile` | Profile name or handle on smaller screens | The heading when the profile sits above the feed, at widths up to 820px | `clamp(2.1rem, 11vw, 2.2rem)` |
| `profileBio` | Profile bio | The biography | `1.15rem` |
| `postText` | Post text | Feed text and opening text in detail views | `clamp(1.3rem, 2.6vw, 1.75rem)` |
| `postBody` | Longer post body | Text after the opening paragraph or quote in detail views, including continuation within a single saved block | `clamp(1.02rem, 1.7vw, 1.22rem)` |
| `supportingText` | Buttons, labels and details | Starting size for navigation, handles and the supporting sizes below | `1rem` |
| `code` | Code blocks | Monospaced code-block text, independently of inline code | `0.85rem` |
| `postEmoji` | Post emoji | Native post emoji text on wider screens | `3.15rem` |
| `postEmojiMobile` | Post emoji on phones | Native post emoji text at widths up to 560px | `2.55rem` |

`defaultText` does not scale the other sizes; use `textScale` for that. `rem` units refer to the browser's root text size, not the body size; `em` units refer to the surrounding text size. A profile heading size set by hand is capped at `2.2rem`.

The emoji settings change native emoji glyphs. With OpenMoji enabled, images fill a proportion of their fixed layout boxes; these font sizes do not resize that artwork or the boxes. Follow-ups have separate native-emoji sizes. Gallery counts have their own independent default, even though it happens to equal the phone emoji size.

### Detail Sizes

Each key inside `theme.fontSizes.overrides` sets one smaller part of the design. Most detail sizes normally follow a main size. If you set `supportingText` by hand, its details follow your value instead of the scale, unless you set them here too. These settings affect size only: existing weights, line heights, layout and responsive rules remain.

In this table, “supporting text” means the size in use for `supportingText`. Percentages describe multiplication of that size, not CSS percentage values to save in JSON. “Scaled” means multiplied by `textScale`.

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
| `galleryCount` | Extra-image counts, such as “+2” | `2.55rem`, scaled, independent of emoji settings |
| `inlineCode` | Inline code inside paragraphs/quotes | `0.78em`, relative to the surrounding text |
| `followUpText` | Follow-up feed/opening text | 80% of `postText` |
| `followUpBody` | Longer follow-up body | 90% of `postBody` |
| `followUpHandle` | Follow-up handles | 88% of the resolved `postHandle` size |
| `followUpDate` | Follow-up dates | 88% of the resolved `postHandle` size, preserving the previous design; independently overridable |
| `followUpEmoji` | Follow-up native emoji | `1.55rem`, scaled |
| `followUpEmojiMobile` | Follow-up native emoji on phones | `1.4rem`, scaled, at widths up to 560px |

## Client Editing Requirements

Clients that support configuration editing MUST offer one text-size control for `theme.textScale`. Individual sizes are intended for hand editing, so clients need not offer controls for them. Section 8.4 of the [client specification](../CLIENT_APPLICATION_SPEC.md#84-theme-settings) covers preserving individual sizes, telling owners when some text will not follow the control, and moving earlier configs to the scale.

## Moving From 0.9.x

Your website keeps its current text sizes without any config changes. Earlier starters listed every main size, and those saved sizes do not follow `textScale`. To use the single setting, remove the sizes you have not customised from `theme.fontSizes` and add `"textScale": 1`. If nothing else remains in `fontSizes`, remove that too.

These are the values earlier starters supplied. Removing a value that matches leaves its size unchanged at scale 1:

| Key in `theme.fontSizes` | Earlier starter value |
| --- | --- |
| `defaultText` | `20px` |
| `defaultTextMobile` | `18px` |
| `profileHeading` | `clamp(2.2rem, 3.7vw, 3.2rem)` |
| `profileHeadingMobile` | `clamp(2.1rem, 11vw, 3.6rem)` |
| `profileBio` | `1.15rem` |
| `postText` | `clamp(1.3rem, 2.6vw, 1.75rem)` |
| `postBody` | `clamp(1.02rem, 1.7vw, 1.22rem)` |
| `supportingText` | `1rem` |
| `code` | `0.85rem` |
| `postEmoji` | `3.15rem` |
| `postEmojiMobile` | `2.55rem` |

Keep any size you chose deliberately, including everything in `overrides`. Adopt the 1.0.0 `script.js` and `style.css` together. No HTML, post-data or feed changes are needed. Custom stylesheets that read `--font-size-*` properties continue to work.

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
