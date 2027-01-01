# Labels And Wording

NovaNet 0.7.0 keeps interface wording in the optional `labels` object in `config.json`. Missing, empty or non-string values use the English renderer defaults below. Labels are plain text, not HTML or Markdown. Empty strings do not hide controls. Configure the text you want to change; there is no need to copy every default into a personal config.

## Templates

Dynamic labels use whole phrases with named placeholders. Reorder or repeat a documented placeholder to suit the desired wording. Values are substituted once, then escaped for their HTML text or attribute context. Unknown placeholders remain literal, and braces inside an inserted value are not substituted again. Placeholder names are case-sensitive.

| Placeholder | Where supplied |
| --- | --- |
| `{page}`, `{pages}` | `pageStatus`: current page and total pages |
| `{start}`, `{end}`, `{total}` | `postRange`: first/last displayed feed positions and total feed items; a thread counts as one item |
| `{count}` | Post-count, days-ago and extra-image labels; `galleryCount` |
| `{author}` | `openPost`, `openThread`, `openThreadReply`: profile handle, then name. `postBy`: resolved feed author name (name, then handle, then `Your name here`). |
| `{date}` | `pageUpdated`: the page's date, in the absolute format for `site.language` |
| `{icon}` | `filterPosts`, `clearFilter`: the Unicode emoji, or the corresponding configurable fallback |
| `{title}` | `rssTitle`, `jsonFeedTitle`: resolved site title, otherwise `Your site name` |

For example:

```json
{
  "labels": {
    "moreInside": "Read the rest",
    "previousPage": "← Newer updates",
    "nextPage": "Older updates →",
    "pageStatus": "{page} / {pages}",
    "postRange": "Showing {start}–{end} of {total}",
    "openPost": "Read {author}’s post"
  }
}
```

The number values are plain decimal strings, matching the original count display. Labels do not accept scripts, markup or executable expressions. The default arrows are part of the editable navigation text. Decorative glyphs such as the filter's `x`, CSS play triangle and Unicode emoji artwork are not translated words.

## Posts, Navigation And Counts

| Key | English default |
| --- | --- |
| `latestPosts` | `latest posts` |
| `backToFeed` | `← Back to feed` |
| `previousPost` | `← Previous` |
| `nextPost` | `Next →` |
| `previousPage` | `← Previous` |
| `nextPage` | `Next →` |
| `pinned` | `Pinned` |
| `pagesHeading` | `Pages` |
| `categoriesHeading` | `Categories` |
| `moreInside` | `More inside` |
| `pageStatus` | `Page {page} of {pages}` |
| `postRange` | `{start}-{end} of {total}` |
| `postCountOne` | `{count} post` |
| `postCountOther` | `{count} posts` |
| `missingPost` | `That post seems to have wandered off.` |
| `missingPage` | `That page seems to have wandered off.` |
| `emptyFilter` | `Nothing in the feed matches that icon.` |
| `loadError` | `Posts could not be loaded.` |
| `pageLoadError` | `This page could not be loaded.` |

`previousPost`/`nextPost` apply only to individual-post navigation. `previousPage`/`nextPage` apply only to feed pagination. `postCount*` appears in the active emoji filter. `pagesHeading` appears above the list of pages in the profile area, and `categoriesHeading` above the emoji that filter the feed. On smaller screens both also name the button that shows the two lists. `missingPage` and `pageLoadError` replace `missingPost` and `loadError` on a [page](pages.md). Error/empty/missing cards also use `today` for their existing date caption.

## Dates And Media

| Key | English default |
| --- | --- |
| `today` | `today` |
| `daysAgoOne` | `{count} day ago` |
| `daysAgoOther` | `{count} days ago` |
| `pageUpdated` | `Updated {date}` |
| `code` | `Code` |
| `wrapCode` | `Wrap code` |
| `unwrapCode` | `Unwrap code` |
| `video` | `Video` |
| `videoPreview` | `Video preview` |
| `playVideo` | `Play video` |
| `galleryCount` | `+{count}` |
| `moreImagesOne` | `{count} more image` |
| `moreImagesOther` | `{count} more images` |

`code` is only the generic code heading: a content block’s explicit `label` or `language` takes precedence. Video `alt` takes precedence over the `videoPreview` fallback. `video` also supplies the fallback link text for videos in generated feeds. `galleryCount` is the visible “+N” overlay; `moreImages*` is its accessible description. The wrap control updates both its tooltip and accessible name when wrapping changes.

## Accessibility

| Key | English default |
| --- | --- |
| `profileRegion` | `Profile` |
| `postsRegion` | `Posts` |
| `profileDetails` | `Profile details` |
| `feedsNavigation` | `Feeds` |
| `postNavigation` | `Post navigation` |
| `pageNavigation` | `Page navigation` |
| `feedFilter` | `Feed filter` |
| `feedPagination` | `Feed pagination` |
| `threadReplies` | `Thread replies` |
| `openPost` | `Open post by {author}` |
| `openThread` | `Open thread by {author}` |
| `openThreadReply` | `Open thread reply by {author}` |
| `filterPosts` | `Filter posts by {icon}` |
| `clearFilter` | `Clear {icon} filter` |
| `icon` | `icon` |
| `thisIcon` | `this icon` |

`profileRegion` and `postsRegion` are applied to the existing `#profile` and `#posts` mounts at runtime. Other accessibility wording is generated with the cards and controls. `threadReplies` labels the group of follow-ups. `icon` is the clear-filter fallback; `thisIcon` is the filter-button fallback when a hexadecimal icon name cannot label itself.

## Credits, Metadata And Feeds

| Key | English default |
| --- | --- |
| `thread` | `Thread` |
| `photoPost` | `Photo post` |
| `videoPost` | `Video post` |
| `postBy` | `Post by {author}` |
| `rssTitle` | `{title} RSS` |
| `jsonFeedTitle` | `{title} JSON Feed` |

The complete OpenMoji attribution sentence, brand/licence names and links remain fixed and are not configurable labels. The feature flag still determines whether in-page emoji attribution is needed.

`thread` labels related-post links in both feeds, not the on-site follow-up group. `photoPost` and `videoPost` supply feed summaries only when no paragraph/quote text or corresponding media `alt` exists. `postBy` is the final summary fallback. `rssTitle`/`jsonFeedTitle` supply the managed HTML feed-discovery titles; they do not rename feed links, which use `profile.links[].label`.

## Plurals And Dates

The `postCount`, `daysAgo` and `moreImages` families use the cardinal plural category selected by `Intl.PluralRules(site.language)`. `One` and `Other` have English defaults above. Authors can additionally supply `Zero`, `Two`, `Few` and `Many` variants for each family, for example `postCountFew` or `daysAgoMany`. Missing/empty `One` and `Other` values use their English defaults. An unavailable `Zero`, `Two`, `Few` or `Many` variant uses that family's resolved `Other` label. Clients implementing independent previews MUST use equivalent locale plural rules; if the locale is unusable, the renderer falls back to `One` for exactly 1 and `Other` otherwise.

`today` applies to same-day posts. `daysAgo*` applies to posts one to six calendar days old. Future dates and dates at least seven days old use the existing absolute date format (numeric day, short month, numeric year) in `site.language`. Calendar-day comparisons use the reader's local timezone. Changing `site.language` does not translate the configured English sentences: authors supply their wording, including relevant plural categories. Native video controls and native emoji descriptions remain browser/OS controlled.

## Client Requirements

Clients supporting config editing MUST support these labels and optional plural variants, explain where each is used, preserve Unicode and valid placeholders, and provide reset-to-default by removing the selected key. They MUST retain unknown label keys and unrelated config fields, and MUST NOT fill omitted defaults into every save. Visible labels, accessibility labels and generated-output labels SHOULD be grouped so they are easy to find; accessibility settings must not be omitted just because they are not visible on screen.

For templates, clients MUST allow only the placeholders documented for that key, report unknown/misspelt placeholders in new edits, and retain valid existing expressions. They SHOULD warn when an edit removes dynamic information such as a count or page number. Unsupported saved placeholders must survive round trips until the owner explicitly edits or repairs them; the renderer leaves them literal. Do not evaluate templates or accept label HTML.

Applying configuration changes still requires the normal complete-file save: managed HTML metadata and both feeds must reflect the final config. Editing `rssTitle`/`jsonFeedTitle` changes the respective existing alternate-link title. Editing `thread`, `video`, `photoPost`, `videoPost` or `postBy` can change generated feed content/summaries. Clients and the manual helper MUST use the same defaults, template substitution and context escaping. A browser preview alone does not update saved static files.

## Upgrading To 0.6.0

New keys are optional and keep the existing English appearance by default. During the explicit version upgrade:

- Preserve all existing label customisations and unknown fields. If `previousPage`/`nextPage` are absent, copy the old resolved `previousPost`/`nextPost` values into them where necessary to preserve customised pagination wording. Do not overwrite explicitly saved page labels.
- `threadReply` had no rendered use and is removed from the supported settings and examples. It may be removed during the explicit upgrade; ordinary saves must preserve it like other unsupported data. `threadReplies` remains active.
- If the owner customised the shell's `#profile` or `#posts` `aria-label`, preserve that wording in `labels.profileRegion`/`labels.postsRegion` when the corresponding config key is absent. These mount labels now come from config at runtime. No new mounts or structural HTML edits are required; do not replace the owner's shell.
- With default wording, this label change alone needs no metadata or feed regeneration: existing generated output is identical. If adopting customised generated-output labels, refresh managed metadata and both feeds with a conforming client or the matching release's helper. The required text-size migration for 0.6.0 still applies.

Profile/site names, biographies, feed-link names, post text, supplied code labels/languages, media alt text and link-preview metadata remain in their existing data fields. They are content rather than translations to move into `labels`. The repository-root welcome page is a separate static product page and does not consume website config.
