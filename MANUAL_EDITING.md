# Working With NovaNet Files

The companion iOS app is the intended posting workflow. If you prefer editing files yourself, this guide covers setup, posting, previewing, and refreshing metadata and feeds with the provided helper script.

## Setup

Open **[novanet-template](https://github.com/mbehan/novanet-template)** on GitHub and choose **Use this template → Create a new repository**. Choose an owner, repository name, and visibility, then create it from the default branch. Your independent repository has the complete website at its root, ready to personalise. It has its own history; take future releases through the [copy-based update process](UPDATING.md#updating-a-template-created-or-copied-website).

For manual setup without a GitHub account, download and extract a [template release](https://github.com/mbehan/novanet-template/tags), or copy the entire `site/` folder from a [NovaNet product release](https://github.com/mbehan/NovaNet/tags). Advanced/developer option: fork or clone the main NovaNet product repository when you need its implementation, demos, and tools together; its website lives under `site/`.

The instructions below use `site/` for your website folder; omit that prefix in a template checkout, or substitute your chosen path if you copied or renamed it. The folder already contains the complete website: shell, shared code, empty posts and feeds, profile/favicon assets, icons, and `VERSION`. Guides, demos, and `scripts/update-site.py` live in the product repository and its releases, outside the template.

1. Edit `site/config.json`: set your profile, asset paths, and `site.url`. Use your final public address, including a subpath if present, rather than the temporary preview address.
2. Prepare the page metadata and both feeds with a conforming client or the standalone helper. For manual editing, keep `scripts/update-site.py` from the matching product release download outside your website folder. With Python 3, run:

   ```sh
   python3 /path/to/update-site.py --site-dir /path/to/my-website
   ```

   No extra packages or other repository files are needed by the helper. On Windows, use `py` in place of `python3`. If working in a full repository checkout, `python3 scripts/update-site.py` selects its `site/` folder by default.
3. [Preview](#previewing), then [publish](#publishing) the completed files. Commit and push if you use Git; uploading the files directly works too.

If you'd like sample posts, copy `demo/posts.json` over `site/posts.json` and copy all of `demo/assets/site/` into `site/assets/site/` too. Run the updater again.

## Optional Prepared Post Data

For larger archives, add `--prepare-post-data` to the updater command to generate the optional files for faster browsing. Subsequent updater runs refresh them when either entry file exists. Publish the generated files together with the updated posts and feeds. To return to the canonical-only workflow, remove `posts-first-page.json` and `posts-index.json`. You can also remove their unreferenced `posts-data/` chunks. See [Prepared Post Data](docs/prepared-post-data.md).

## Theme Colours

Change `theme.palette` to choose a colour scheme for the whole website, such as `midnight` or `seaside`. [Theme Colours](docs/theme-colours.md) lists the palettes, and explains how to set individual colours and move an earlier config to a palette. Refresh managed metadata after changing the page background or palette, and review the text/background pairs when setting your own colours.

## Text Sizes

Change `theme.textScale` to make all text larger or smaller. `1` is the standard size and `1.1` is 10% larger. To set particular sizes yourself, add them to `theme.fontSizes`; those sizes stay fixed when the scale changes. [Text Sizes](docs/text-sizes.md) lists every size and explains how to move an earlier config to the single setting.

## Rounded Corners And Shadows

Change `theme.radiusScale` to make all corners rounder or squarer, from `0` for square corners to `2` for twice the standard rounding. `theme.shadowScale`, `theme.shadowColor` and `theme.shadowDirection` set the size, colour and direction of every shadow. To set particular corners or shadows yourself, add them to `theme.radii` or `theme.shadows`. [Rounded Corners And Shadows](docs/corners-and-shadows.md) lists every value and explains how to move an earlier config to the shared settings.

## Labels And Wording

The starter lists all fixed base labels. Existing configs can omit them and use the same wording; there is no need to copy the list into a personal site. Optional extra plural forms and individual colours, text sizes, corners and shadows remain absent. The product's [configuration reference](docs/configuration-reference.md) explains missing settings and defaults for client developers without adding a file to your website. In 0.7.0, fixed fallbacks match starter values; read the upgrade notes before adopting this change in a partial config.

Use optional `labels` settings for button text, dates, counts, accessibility descriptions and generated feed wording. [Labels And Wording](docs/labels.md) lists the defaults and named placeholders. Missing settings keep the English defaults. Save labels as plain text, then refresh managed metadata and feeds as part of a completed config edit.

## Editing Posts

`site/posts.json` is an ordered array. This complete file creates one post:

```json
[
  {
    "id": "hello-world",
    "date": "2026-10-12",
    "emoji": "👋",
    "content": [
      { "type": "paragraph", "text": "Hello from my own website!" }
    ]
  }
]
```

Put new posts at the top; NovaNet follows the file's order. Give each post a unique `id` and keep it when editing, so its link stays the same. JSON needs double quotes and no trailing commas or comments. To empty the feed, use `[]`.

Mix paragraphs, quotes, images, videos, links, and code in a post's `content` array. The [sample posts](demo/posts.json) show each type. Text supports `[plain-label links](https://example.com)`, `*emphasis*`, `**bold**`, `***bold italic***`, and single-backtick inline code. Keep each expression on one line. Formatting is flat: link labels are plain text, and emphasis cannot contain links or code. Underscores, asterisk runs longer than three, repeated backticks, and incomplete expressions remain literal. Use a backslash to escape formatting punctuation. The [client specification](CLIENT_APPLICATION_SPEC.md#41-paragraphs-and-quotes) and [fixtures](fixtures/inline-markdown.json) define the complete grammar.

Paragraph text also supports headings and flat lists. Begin a line with `#` through `######` for a heading, `-`, `+`, or `*` for a bullet, or a number and period such as `1.` for a numbered item. Follow the marker with a space and the text. Keep list items on consecutive, unindented lines. A blank line starts a new list if another item follows. Indent a marker by one space to keep it literal. See [the paragraph syntax rules](CLIENT_APPLICATION_SPEC.md#413-headings-and-lists).

A few options, added alongside `id`:

- `"pinned": true` keeps a post or thread at the front.
- `"parentId": "hello-world"` continues that post in a thread. All members are posts by the same author; visitors don't submit replies.
- `"previewImages": "none"`, `"first"`, or `"all"` controls image previews.
- `"previewCode": "none"` saves code snippets for the full post view.

To choose exactly what a post shows in the feed, add `"preview": true` to each block you want, inside `content`:

```json
"content": [
  { "type": "paragraph", "text": "This appears in the feed.", "preview": true },
  { "type": "paragraph", "text": "This waits inside the post." },
  { "type": "quote", "text": "This appears in the feed too.", "preview": true }
]
```

Chosen blocks appear in full, with each photo on its own rather than in a grid, and “More inside” shows when you leave any out. Mark every block to show the whole post. With no marks, NovaNet chooses the preview for you. Marked posts ignore `previewImages` and `previewCode`.

Image and video blocks accept an optional plain-text `caption`. Leave it out to keep the existing appearance. Captions appear over single-media feed posts and beneath media in post details and blocks you choose for the feed; image grids and other feed previews omit them. Keep `alt` as a separate accessibility description.

Add your media files under `site/assets/site/` and use paths such as `assets/site/photo.jpg` in content blocks. Stored paths are relative to the website folder, so omit the leading `site/`. Link previews, video posters, and code highlighting are stored with the post, not generated by the website or updater. The [client specification](CLIENT_APPLICATION_SPEC.md) explains the full format, including safe syntax tokens, deletion, and configuration.

## Pages

`site/pages.json` is an ordered array of standalone pages that stay out of the feed. Give each page an `id`, a `title` and the same `content` blocks as a post. Add `"listed": true` to show it in the profile area. A page with the id `about` opens at `?page=about`. [Pages](docs/pages.md) describes every field. Changing pages alone needs no regenerated output; the helper checks the file when you run it.

## Keeping Output In Sync

After creating, editing, or deleting posts, or changing config, run:

```sh
python3 /path/to/update-site.py --site-dir /path/to/my-website
```

This updates static page metadata, fonts, favicons, and both feeds. Save and publish those files alongside your JSON and media.

## Publishing

Publish your **website folder's contents** as your website root. On a host with a publish-directory setting, choose the repository root for a template checkout, or `site` for a product checkout; leave the build command empty. For an upload-based host, upload that folder's contents.

Configure hosting and publishing through your host or external tooling, including any GitHub Pages integration. NovaNet supplies the completed website files; hosting integrations belong outside this repository.

Use your public URL in config, including any hosting subpath; the folder name `site` is not automatically part of that address.

## Previewing

For a template checkout, run `python3 -m http.server 8000` from its repository root. For a copied website, serve your folder directly:

```sh
python3 -m http.server 8000 --directory /path/to/my-website
```

Open [localhost:8000](http://localhost:8000). No surrounding repository is needed.

For a full checkout, start a static file server from the repository folder:

```sh
python3 -m http.server 8000
```

Open [your site](http://localhost:8000/site/), [the default demo](http://localhost:8000/demo/), or [the alternate demo](http://localhost:8000/demo/alternate.html). Save your edits and refresh the browser. Use a server rather than opening an HTML file directly, so the site can fetch its JSON. If CSS or JavaScript changes seem stuck, try a hard refresh. Press Ctrl+C in the terminal to stop the server.

To preview exactly what a host serves, run `python3 -m http.server 8000 --directory site` instead and open [localhost:8000](http://localhost:8000). That server exposes only the deployable website.

In the NovaNet product checkout, keep the initial personal files under `site/` fixed after release. Use temporary copies outside the checkout for personalisation checks. Refresh examples with `python3 scripts/update-site.py --site-dir demo`. The alternate demo shares posts and feeds with the default; maintain its head metadata, font and favicon links in `demo/alternate.html` when changing its config.

See [UPDATING.md](UPDATING.md) for taking NovaNet releases while keeping your personal files and HTML.
