# Configuration Reference For Clients

[configuration-reference.json](configuration-reference.json) describes the settings supported by this NovaNet release. It is machine-readable product documentation, versioned alongside the [client specification](../CLIENT_APPLICATION_SPEC.md). It is not part of the deployable website, and site owners do not need to copy, maintain or publish it.

NovaNet 1.0.0 uses reference format 2. It adds shared settings for all colours, text, corners and shadows: `theme.palette`, `theme.textScale`, `theme.radiusScale`, `theme.shadowScale`, `theme.shadowColor` and `theme.shadowDirection`. It also adds the `number` type, the `scaled`, `shadow` and `palette` default rules, `suggestedRange` and the list of `palettes`. Releases 0.7.0 to 0.9.0 use format 1. The individual colours and the `theme.fontSizes`, `theme.radii` and `theme.shadows` settings are now advanced and absent from the starter.

## Selecting A Version

Read the website's `VERSION` and use the reference from that exact product release tag. For example, NovaNet 0.7.0 uses `docs/configuration-reference.json` in product tag `v0.7.0`. Its download address is:

```text
https://raw.githubusercontent.com/mbehan/NovaNet/v0.7.0/docs/configuration-reference.json
```

Clients may bundle supported references for offline editing or download and cache them. Verify both `formatVersion` and `novaNetVersion` before use; do not use the moving `main` branch as the defaults for an installed release. The reference first ships in 0.7.0: earlier tags do not contain it. Clients supporting earlier releases need their own verified implementation of those releases' documented rules. A missing `VERSION`, unavailable reference or unsupported reference format must not be treated as the latest release. Explain the unsupported editing capability and preserve the site's data; a client with its own verified support may continue using that support.

## Format 2

The top-level JSON object has `formatVersion: 2`, the exact `novaNetVersion`, a plain-text `description`, ordered `groups`, ordered `settings` and ordered `palettes`. Each palette has the `id` to save in `theme.palette`, a suggested `name` and `description`, and its complete `colorScheme`, `colors` and `postBackgrounds`. Group objects contain `id`, a suggested editor `label` and `description`. Each setting has:

| Field | Meaning |
| --- | --- |
| `path` | Dot-separated key path relative to `config.json`, such as `theme.radii.control`. No array indices or executable expressions. Paths are unique. |
| `group` | ID of a group defined in this reference. Group and setting order are suggested display order. |
| `label`, `description` | Suggested English editor wording and explanation of where the setting is used. Clients may localise them. Render these as text. |
| `type` | JSON type: `string`, `boolean`, `number` or `array`. Group objects are containers, not separately editable values. |
| `format` | Validation/editor hint from the table below; it supplements `type`. The client spec remains the complete authoring contract. |
| `level` | `primary` or `advanced`. Individual colours, text sizes, corners and shadows are advanced; editors that offer them must keep them in separate advanced sections. Optional additional plural forms are advanced wording settings. |
| `default` | The omitted-key rule, using one of the seven kinds below. A default is not necessarily a fixed value. |
| `reset` | Always `remove`: delete the saved key, preserving siblings and unknown fields. Do not write the reference's default or starter value. |
| `starterValue` | Optional: the value explicitly supplied in this release's starter config. Its absence means the starter omits this setting. For fixed settings in 0.7.0 it matches the omitted-key default; automatic settings remain absent from the starter. |
| `automatic` | Optional boolean: `true` for individual colours, text sizes, corners and shadows. An absent saved key is **Automatic**, including sizes with independent fixed defaults. |
| `emptyBehavior` | Optional explanation of intentionally empty values and defensive fallbacks. Empty and absent are not interchangeable. |
| `placeholders` | For label templates, the complete list of allowed placeholder names, without braces. An empty list means no placeholders. |
| `plural` | Optional `{ "family": "postCount", "category": "few" }` metadata for each supported plural form. |
| `items` | Array-item contract: `type`, and either `format` or ordered object `fields`. Each object field has `key`, `label`, `description`, `type`, `format` and a `required` boolean. Supplied arrays replace the default array; preserve order. |
| `requiredForSetup` | Optional boolean: a public site URL must be supplied before completing setup/output preparation. This is not permission to rewrite existing files. |
| `help` | Optional documentation path relative to this reference's directory, resolved within the same product tag. |
| `suggestedRange` | Optional `{ "minimum", "maximum", "step" }` for a slider. Valid saved values can fall outside it and must be preserved. |
| `cssVariable` | Optional renderer CSS custom property for text sizes, corners and shadows, useful for preview/consistency checks. It is not a config key. |

Unknown descriptive fields may be ignored. A client must not guess the meaning of an unsupported default kind, format or reference-format version; preserve the corresponding site values and explain the limitation. The format's version changes independently of the NovaNet release version. New semantics require a new format version; adding settings with these existing semantics does not.

### Default Rules

| `kind` | Fields and interpretation |
| --- | --- |
| `literal` | `value`: the JSON value for an omitted key. For an automatic text size this is the stylesheet's fixed automatic value, not an instruction to save an override. |
| `scaled` | `value`: a CSS size; `by`: the path of a scale setting. Multiply the size by the site's resolved scale. With the optional `pillFrom`, a scale of at least that number gives fully rounded ends instead. |
| `shadow` | `layers`: ordered box-shadow layers, each with `distance` and `blur` in pixels and a `strength`. Multiply both lengths by the resolved `theme.shadowScale`. Offset the layer by its distance in the direction of `theme.shadowDirection`: `x = sin(direction) * distance`, `y = -cos(direction) * distance`. Multiply the opacity of `theme.shadowColor` by `strength`. |
| `scale` | `source`: another setting path; `multiplier`: a positive number. Resolve the source from saved config or its own omitted-key rule, then multiply its CSS size by this factor. Source paths may themselves be advanced overrides. |
| `palette` | Use the value at the same key in the site's resolved palette. For example, `theme.colors.accent` uses `colors.accent`. A missing or unknown `theme.palette` resolves to its default. |
| `plural` | `source`: the corresponding `Other` label path. When this optional category is absent or empty, use the resolved other phrase. Category selection still follows the site's language. |
| `unset` | No renderer default for this key. Do not manufacture a value. Show an appropriate unset/required state and use the setting description and client spec for output preparation. |

Resolve against the owner's saved choices, not against `starterValue`. For example, an absent `postDate` override follows 95% of the site's resolved `supportingText`, including a customised value. An absent `followUpDate` follows 88% of the resolved `overrides.postHandle`, which may itself be automatic or explicit. An absent `galleryCount` is `2.55rem` multiplied by `theme.textScale`, with no emoji dependency.

A saved individual value replaces its automatic rule and does not follow the shared settings. Apply a scale only where a `scaled` rule is reached: a size with a `scale` rule already follows its source.

CSS values need not resolve to a single pixel number. Preserve expressions such as `clamp(...)`, `calc(...)`, `rem` and `em`; a scale can be represented symbolically as `calc(<source> * <multiplier>)`. Evaluate CSS through a browser preview when a computed size is needed. An `em` value depends on the surrounding text. Heading caps, fitting, media breakpoints, derived colours and browser font metrics still follow the renderer and the detailed guides. The reference is not a replacement rendering engine.

In 0.7.0, every fixed omitted-key default matches the starter value. The browser merges these defaults recursively, and output preparation resolves missing output fields the same way. Valid saved values, including deliberate empty values, take precedence. Empty-value behaviour is specified separately; invalid existing values must not be silently repaired during unrelated edits. Generated HTML and feeds also follow the context rules in [section 9 of the client spec](../CLIENT_APPLICATION_SPEC.md#9-completing-a-file-update): an explicitly empty feed description falls back to the resolved bio, and a feed author uses resolved name, then handle, then `Your name here`. The default handle is empty, so the browser's identity follows the resolved name. Font and favicon defaults take effect in HTML when that output is prepared; changing config alone does not rewrite the file. The placeholder public URL must be replaced with the owner's actual address before completing setup/output preparation.

### Formats

| Format | Authoring constraint / editor hint |
| --- | --- |
| `text` | Literal string; context-specific empty behaviour is documented per setting. |
| `nonempty-text` | Non-empty string, used for link text. |
| `inline-markdown` | Literal source using NovaNet's supported flat inline Markdown grammar. |
| `public-url` | Absolute HTTP/HTTPS public base URL, including a subpath if needed; no query or fragment. |
| `link-url` | HTTP/HTTPS, `mailto:` or a website-relative link; no executable or device-only protocols. |
| `asset-url` | Website-relative asset path or HTTP/HTTPS URL; empty hides/clears the configured asset. |
| `stylesheet-url` | Website-relative font stylesheet path or HTTP/HTTPS URL; empty means no external stylesheet. |
| `language-tag` | Non-empty language tag used for HTML/feeds, date formatting and plural selection. |
| `unicode-emoji` | Unicode emoji, including joined/skin-tone sequences; no custom named-icon syntax. |
| `boolean` | JSON boolean. |
| `color-scheme` | CSS colour-scheme string; simple editors should offer `light` and `dark`. |
| `palette` | `id` of an entry in `palettes`. Preserve an unknown value until the owner chooses another. |
| `css-font-family` | CSS font-family string, including fallback fonts. |
| `css-color` | Non-empty CSS colour string, including alpha colours; not restricted to hex. |
| `css-box-shadow` | CSS box-shadow string, including multiple shadows or `none`. |
| `css-font-size` | Valid CSS font-size string; preserve expressions unsupported by a slider. |
| `text-scale` | Positive JSON number, where `1` is the standard text size. Save a number, not a string or percentage. |
| `scale` | JSON number of zero or more, where `1` is the standard appearance. Save a number, not a string or percentage. |
| `degrees` | JSON number giving a direction in degrees clockwise, where `0` is up. |
| `css-border-radius` | CSS border-radius string; `0` gives square corners. |
| `css-color-list` | Ordered array of non-empty CSS colour strings. |
| `profile-links` | Ordered array of link objects described by `items.fields`. |
| `label-template` | Plain text with only the documented named placeholders. Follow one-pass substitution, escaping and plural rules in [Labels And Wording](labels.md). |

## Editing Experience

Clients supporting config editing must explain affected elements and show the effective default or automatic relationship even when the saved key is absent. For example:

```text
Post dates
Automatic · 95% of Buttons, labels and details
```

Show a saved explicit value as a custom value even if it currently equals the default. Changing a parent setting must not silently overwrite an explicit override. Opening an editor, previewing, cancelling, or saving another setting must not materialise missing defaults. Reset removes only the chosen key. An unset value can still have a useful label and description even when there is no value to display.

The starter config includes all fixed base labels to aid discovery and hand editing. It deliberately omits individual colours, text sizes, corners, shadows and optional extra plural categories. Existing sites need not copy these label additions; the reference lets clients edit complete and partial configs equally. Review the changed fixed fallbacks below before adopting 0.7.0. Fixed OpenMoji attribution is not a configurable setting and is absent from the reference.

## Upgrading From 0.6.0

The 0.7.0 runtime and output helper now use the starter's fixed values for omitted keys. Explicit values are retained; empty values still hide optional elements where documented. Review partial configs and save prior effective values explicitly when they should remain. Clients must perform this as an explicit upgrade, separately from ordinary edits.

| Omitted field | 0.6.0 fallback | 0.7.0 fallback / preservation action |
| --- | --- | --- |
| `site.title` | `Personal Website` | `Your site name`; save the old title to retain it. |
| `site.description` | Empty browser default; HTML empty, feeds could use saved bio | Starter description. Save an empty string to retain empty HTML / bio-derived feed description. |
| `site.url` | No default | `https://example.com` placeholder. Supply the actual public address; never use the placeholder to complete a personal site's output. |
| `site.language` | `en` | `en-IE`; save `en` to retain previous date/plural formatting. |
| `profile.name` | Empty | `Your name here`; save empty to retain handle-first feed authorship. |
| `profile.handle` | `@you` | Empty, so the profile uses the resolved name. Save `@you` only if the old placeholder was intentional. |
| `profile.bio`, `profile.location` | Empty | Starter bio/location. Save empty strings to keep them hidden. |
| `profile.photoAlt` | `Profile photo` | Starter silhouette description. Supply alternative text appropriate to the owner's actual image. |
| `profile.links` | Empty list | Starter RSS/JSON Feed links. Save `[]` to keep links absent. |
| `assets.profilePhoto` | `assets/profile.jpg` | Shipped `assets/site/profile-placeholder.jpg`. Retain the existing photo path, or save empty to hide it. |
| Favicon asset paths | Unset; helper wrote empty hrefs | Starter favicon paths. Save explicit empty values to retain no configured icons. |
| `theme.fontFamily` | `system-ui, sans-serif` in the renderer | Starter Source Sans stack. Save the old family if desired. |
| `theme.fontStylesheet` | Unset; helper wrote `data:text/css,` | Starter Google Fonts CSS address. Save empty to retain no external stylesheet. |
| `profileHeading`, `profileHeadingMobile` in `theme.fontSizes` | Both `2.2rem` | Starter `clamp(...)` expressions. Save `2.2rem` to preserve the old defaults; the existing heading cap/fitting still applies. |
| Missing, empty or unusable `theme.postBackgrounds` | Single yellow `#f8d66d` | Complete ten-colour starter palette. Save `["#f8d66d"]` to retain uniform yellow. |

Colours, shadows, radii, feature flags, other primary sizes, automatic advanced relationships and label wording retain their prior defaults. For generated feed authorship, the old helper used saved name, then handle, then `Author`; the new helper resolves omitted fields first, with `Your name here` as the final fallback. Preserve the old author explicitly when needed. An explicitly empty language/title still uses the new context fallback (`en-IE` / `Your site name`), so save the old effective string to retain it.

No structural HTML or post-data migration is required. Regenerate managed metadata and both feeds if changed omitted-key fallbacks affect their content. Fully explicit configs with unchanged output need no regeneration for this release. The starter's added labels must not overwrite owner wording or require expanding existing configs; both complete and partial configs are supported. Merge-based consumers may need to resolve starter-label additions in favour of their own values and deliberate omissions.

## Maintaining The Reference

Maintain this file with the renderer, CSS defaults, starter choices, label/template contract and client spec. Advance `novaNetVersion` for each release, even if its settings are unchanged, so the exact tagged reference matches `VERSION`. Before release, run the development-only consistency check:

```sh
node scripts/check-config-reference.mjs
```

This requires Node for maintainers only; the website and clients do not need Node or this script. It checks coverage, versions, defaults, starter values, label placeholders/plurals and automatic relationships against the shared implementation. Review descriptions and context-dependent behaviour as well. Do not add this documentation or checker to `site/` or `novanet-template`.
