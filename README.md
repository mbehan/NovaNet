# NovaNet

NovaNet is a simple, configurable blog or short-post feed that gives you the quick-to-get-started, quick-to-post niceness of social media, but on a website that you own.

<table>
  <tr>
    <td>
      <img src="https://github.com/user-attachments/assets/f8aa3fd4-3749-4507-ab2d-32a7088ac38f" width="400px" />
    </td>
    <td>
      <img src="https://github.com/user-attachments/assets/4eca26c5-15db-4238-a6d9-7f02dc6e01f6" width="400px" />
    </td>
  </tr>
  <tr>
    <td>The default look</td>
    <td>A sample alternative config</td>
  </tr>
</table>

Post quickly from anywhere with the NovaNet iOS app. There's no algorithm, no lock-in, no engagement machine. Your internet friends can visit your domain or subscribe to your RSS feed like the good old days.

## What is NovaNet?

- It is a static website: HTML, CSS, JavaScript, and some images.
- Posts live in `posts.json`, simplifying posting from the iOS app or potentially other tools.
- The look and feel is driven by `config.json`.
- RSS and JSON Feed are generated for you.

## Versioning

This checkout prepares **NovaNet 0.2.0**. [VERSION](VERSION) identifies the implementation, and the [client application specification](CLIENT_APPLICATION_SPEC.md) uses the same release version. Annotated `vX.Y.Z` tags preserve released code and specifications together. [CHANGELOG.md](CHANGELOG.md) records release changes and any migration requirements; `v0.1.0` remains the previous release until `v0.2.0` is tagged.

We use [Semantic Versioning](https://semver.org/). While NovaNet is below `1.0.0`, patch releases cover compatible fixes and documentation clarifications; minor releases cover features or contract changes, which may include breaking changes. Breaking changes and migration steps must be called out explicitly. Released tags are kept fixed; further changes belong to a new release.

Keep `VERSION` with your site's files and update it when adopting a NovaNet implementation release, not when posting or changing your config. Client applications should state which NovaNet versions they support. [Updating your site](UPDATING.md) explains Sync fork, release selection, and migrations.

## Customisation

Start with `config.json`. That is where most of the personality lives:

| Section | What goes here |
| --- | --- |
| `site` | Your title, description, public URL, and language. Set `url` to the address visitors use, including any repository path. |
| `profile` | Your name, optional handle, bio, location, and links. The handle appears in the heading and on posts; leave it empty to use your name there instead. Feeds use your name, falling back to the handle if no name is supplied. |
| `assets` | Paths to your profile photo and favicons. Add your files first, then use a path such as `assets/site/profile.jpg`. |
| `features` | `true` or `false` switches for emoji artwork, post emoji and handles, filtering, and hover effects. |
| `theme` | Fonts, colours, type sizes, rounded corners, and the `postColors` list. A list with one colour gives every post the same background. |
| `labels` | Common interface wording, including the thread and code-wrap controls. |

For example, `theme.fontSizes.code` changes snippet text, `theme.fontSizes.feedLabel` sizes the "latest posts" label, and `theme.radii.card` changes card corners. Sizes accept CSS values such as `"18px"` or `"0.85rem"`; copy an existing value as a starting point. Use `"0"` for square corners. Feature switches use `true` and `false` without quotes.

`theme.fontFamily` names the font; `theme.fontStylesheet` can load a web font. Leave the stylesheet empty for fonts already on the visitor's device.

JSON does not allow comments or a comma after the last item. Keep explanations in this README and copy the surrounding structure when adding a setting. You can leave optional settings out: `script.js` fills in defaults. Lists such as profile links and post colours replace the default list rather than adding to it.

The [alternate demo](demo/alternate.html) pairs warm ivory and soft sage with Space Grotesk type, gently rounded cards and subtle shadows, using the same sample posts. Its look comes entirely from existing config settings, including an empty handle to show the author's name. Compare `demo/config_alternate.json` with `demo/config.json` to see how it works. To use that look on your site, copy its settings into your own `config.json`, choose your own profile image, and refresh your page's metadata and feeds as usual.

Both demos use the same generated portrait of a fictional person as a placeholder. Replace it with your own image through `assets.profilePhoto` and update `profile.photoAlt` to describe it.

Changes to colours and wording appear when you refresh. Your page's font stylesheet, favicons, and metadata are updated by a client, the optional Action, or the [local update script](#local-editing). Both demos share the default demo's feeds. The alternate demo's head is maintained directly in `demo/alternate.html`; keep its metadata, font and favicon links aligned with its config when changing the example.

Your root `index.html` belongs to your site, including any custom HTML. Keep its `#profile`, `#posts`, and `#site-footer` mount points and shared script/style links. You can also edit `style.css` and `script.js`, though those shared files may need conflict resolution when taking updates.

## Get Started Quickly

Fork this repo to keep a connection to NovaNet updates. The examples live in `demo/`; your personal files are added at the root and committed in your fork. They are not ignored by Git. A client can initialise these files, or you can copy them yourself:

1. Fork this repo on GitHub, then clone your fork if you prefer local editing.
2. Replace the root welcome page with a copy of `demo/index.html`, and copy `demo/config.json` to `config.json` at the root. In your new HTML, change `../style.css` to `style.css` and `../script.js` to `script.js`.
3. Create `posts.json` containing `[]` for an empty feed. Copy `demo/assets/site/profile-placeholder.jpg` and `demo/assets/site/favicons/` into `assets/site/`, or supply your own files and update the config paths.
4. Edit your profile, theme, and public `site.url`. The example URL is a placeholder. Keep `assets/openmoji/` for shared icons; `assets/site/` is yours.
5. Prepare metadata and feeds with a conforming client or `python3 scripts/update-site.py`, then preview and commit your personal files. The existing Action is an optional alternative for hand edits on GitHub.
6. Publish the repository root to any static host. For GitHub Pages, open **Settings > Pages**, choose your main branch and the project root, and save.

Set `site.url` to that public address before sharing your feeds, so their links lead to your own site.

Want the sample posts too? Copy `demo/posts.json` instead of starting empty, and copy all of `demo/assets/site/` into `assets/site/`. These samples are then your files; future changes to the demo will not change your posts.

Before creating a personal site, the root shows a static welcome page linking to setup and the examples at `demo/index.html` and `demo/alternate.html`. It works without JavaScript or generation. Replace it during setup; NovaNet keeps that upstream placeholder fixed so your personal page stays yours during updates. The [local workflow](#local-editing) explains serving and refreshing files.

## Publish With GitHub Pages

Set `site.url` in `config.json` to your GitHub Pages public URL, or your custom domain if you have configured one.

Commit your complete static files. If you are editing on GitHub with Actions enabled in your fork, the existing updater can prepare metadata and feeds; a conforming client prepares them directly. Hosting itself needs no generator or Action.

The iOS app works by committing to your GitHub repo, so GitHub Pages, or something that you can automatically deploy to from a GitHub repo, is the easiest setup if you want quick posting from the app. NovaNet does not require GitHub though; you can do it all from the Raspberry Pi you have velcroed to the underside of your desk if you're into that sort of thing.

## Posting

Posts live in `posts.json`. The companion iOS app updates that file and uploads related assets, giving you a quick posting experience that feels familiar from social apps.

App setup, authentication, and posting instructions are still to come.

You can also edit `posts.json` directly or build your own posting tool. NovaNet does not care where the JSON came from as long as the shape is right.

Building a client app? The [client application specification](CLIENT_APPLICATION_SPEC.md) covers posting, editing, deletion, configuration, and preparing complete static files, including media, metadata, and feeds. Clients produce files ready to preview or publish without an Action or update script; authentication and publishing are separate optional features.

The file is a JSON array (`[...]`), with one object per post. Here is a small, complete example:

```json
[
  {
    "id": "hello-world",
    "emoji": "📝",
    "date": "2026-05-14",
    "content": [
      {
        "type": "paragraph",
        "text": "Hello from my own website."
      },
      {
        "type": "link",
        "url": "https://example.com"
      }
    ]
  }
]
```

Give each post a unique `id` and keep it when editing: it is part of the post's URL. Dates use `YYYY-MM-DD`. Put new posts where you want them in the file, usually at the top; NovaNet keeps that order rather than sorting by date. Add `"pinned": true` alongside `id` to bring a post or its thread to the front of the feed.

Supported content blocks:

- `paragraph` with `text`
- `quote` with `text`
- `code` with `code`, optional `language`, optional `label`, and optional highlighting `tokens`
- `image` with `src` and optional `alt`
- `video` with `src`, optional `poster`, optional `alt`, and optional `typeHint`
- `link` with `url`, optional `title`, optional `description`, optional `site`, and optional `image`

Paragraphs and quotes support `[links](https://example.com)`, `*emphasis*` or `_emphasis_`, and inline code in backticks. Use `\n` inside a JSON string for a line break. This is a little bit of Markdown, so headings, bold text, lists, and raw HTML are not interpreted as formatting.

If you are editing directly in GitHub, commit the change and let the included Action update the page metadata and feeds. If you are editing locally or not using Actions, follow [Local Editing](#local-editing).

## Feed Previews

Longer posts show a shorter preview in the feed; opening a post shows its full content. You can adjust media previews with fields alongside `id`, `date`, and `content`:

| Field | Value | Feed behaviour |
| --- | --- | --- |
| `previewImages` | `"none"` | Hide post images in the feed. |
| `previewImages` | `"first"` | Show the first image. |
| `previewImages` | `"all"` | Show an image gallery, with up to four tiles and a count for any extra images. |
| `previewCode` | `"none"` | Keep snippets for the detail view. |
| `previewCode` | `"single"` | Include a snippet when the post has exactly one code block. This is the default. |

If you leave `previewImages` out, posts made of multiple images and at most one paragraph or quote get a gallery. Other posts preview the first image. These settings affect the website's feed preview; RSS and JSON Feed still include full posts.

For example, add `"previewCode": "none"` to a post if you would rather save its code for readers who open it. `false` is also accepted for that setting.

## Code Syntax Highlighting

Snippets use a compact font, adjustable through `theme.fontSizes.code` (default `0.85rem`). When a snippet is too wide, a line-wrap button appears in its header. Toggle it to wrap long lines or return to horizontal scrolling; snippets that already fit have no button.

Code blocks always keep their plain source in `code`. The companion app or another posting tool can prepare an optional `tokens` array to add syntax colours:

```json
{
  "type": "code",
  "language": "swift",
  "code": "let answer = 42\n",
  "tokens": [
    { "text": "let", "type": "keyword" },
    { "text": " answer = " },
    { "text": "42", "type": "number" },
    { "text": "\n" }
  ]
}
```

Each token has literal `text` and an optional `type`. The supported types are `keyword`, `call`, `property`, `type`, `string`, `number`, `comment`, `dotAccess`, and `preprocessing`. Leave `type` out for plain text. The types work with any code language; `language` still supplies the snippet's label.

Token text must join together to reproduce `code` exactly, including spaces and newlines. NovaNet escapes all token text and supplies the colours. If tokens are missing, empty, invalid, use unsupported types, or no longer match the source, the whole snippet falls back to escaped plain code. RSS and JSON Feed include the same safe token markup, though readers may display it without colours.

**For posting tools:** choose a highlighter for the supported languages, map its output to these token types, and store the resulting tokens directly in the code block. Generate or refresh tokens whenever code changes, preserve the plain source exactly, and omit tokens when highlighting is unavailable. The [client application specification](CLIENT_APPLICATION_SPEC.md#42-code-and-syntax-highlighting) has the full requirements. NovaNet itself does not generate tokens or require a highlighting toolchain.

## Threaded Posts

Add `parentId` when a post continues or replies to another post:

```json
{
  "id": "follow-up",
  "parentId": "hello-world",
  "emoji": "💬",
  "date": "2026-05-15",
  "content": [
    {
      "type": "paragraph",
      "text": "One more thought."
    }
  ]
}
```

NovaNet groups the parent and its replies into one feed card. Opening any member shows the whole thread in full, using the same card styling as the feed. Replies can also point to another reply; the root appears first, followed by replies grouped by depth.

A thread counts as one of the 20 feed items on a page. Pinning any member pins the whole thread, and an emoji filter includes the whole thread when any member matches. Threads take the position of their first member in `posts.json`, with pinned threads shown first.

For the iOS app and other posting tools, `parentId` is an optional, case-sensitive string matching an existing post's stable `id`. Keep every member as its own object in the same `posts.json` array, with its own `date` and `content`. Preserve IDs and source order, and avoid self-references or cycles. An unavailable parent leaves the post as a root; cyclic relationships display as standalone posts.

RSS and JSON Feed keep each member as a separate entry, with links to the other posts in its thread. Run the updater after editing posts, as usual.

## Local Editing

If you do not want to edit everything directly in GitHub, work locally and run the update script yourself.

Clone your fork:

```sh
git clone https://github.com/your-username/novanet.git
cd novanet
```

After changing `config.json` or `posts.json`, run:

```sh
python3 scripts/update-site.py
```

On Windows:

```sh
py scripts/update-site.py
```

That updates page metadata and regenerates the RSS and JSON feeds.

Run these commands from the repository folder, using Python 3. You do not need Node or any extra Python packages.

To preview locally, serve the folder with any static file server. Opening `index.html` directly will not load the JSON files, so use a server such as:

```sh
python3 -m http.server 8000
```

Then open your site's root, or the demo before initialising a site:

```text
http://localhost:8000
http://localhost:8000/demo/index.html
```

Save your changes and refresh the browser to see them. If JavaScript or CSS changes seem stuck, try a hard refresh. Press Ctrl+C in the terminal when you are finished with the preview server.

To refresh the examples' metadata and feeds, use `python3 scripts/update-site.py --site-dir demo`. This leaves any personal root files alone.

## Taking Updates

Use GitHub's **Sync fork > Update branch** to adopt changes from NovaNet's `main`, after checking [CHANGELOG.md](CHANGELOG.md). Shared development happens on branches; `main` is the branch for completed releases. Syncing preserves your site-owned files because NovaNet maintains its examples under `demo/` instead.

Check release notes for required data or HTML migrations and any need to regenerate feeds. A sync brings in code; additional steps must be completed before publishing if the release requires them. See [UPDATING.md](UPDATING.md), especially the one-time migration from `v0.1.0`. Choosing a specific tag is also supported.

## Project Structure

- `demo/` - example page shells, configs, posts, media, and generated feeds; these use the shared renderer and styles
- `index.html` - initial static welcome page; replace it with your personal page shell during setup
- `config.json`, `posts.json`, `feeds/` - personal files you add and track in your fork
- `script.js` - post loading, rendering, routing, filtering, and lightweight markdown rendering
- `style.css` - the visual design
- `CLIENT_APPLICATION_SPEC.md` - requirements for posting tools and configuration editors
- `VERSION` - NovaNet implementation version
- `CHANGELOG.md` - release changes and migration notes
- `UPDATING.md` - ownership rules, Sync fork, and migration instructions
- `assets/openmoji/` - shared vendored OpenMoji SVGs
- `assets/site/` - personal assets you add in your fork; existing sites may keep other paths outside the shared directory
- `scripts/update-site.py` - applies config to static metadata and regenerates feeds
- `.github/workflows/update-site.yml` - GitHub Action that runs the update script and commits page metadata/feed changes

## Link Previews And Video Posters

Link previews and video posters live directly in `posts.json`.

For link previews, add `title`, `description`, `site`, and `image` to a `link` block. If you only provide `url`, NovaNet still renders a simple link card.

For video previews, add `poster` to a `video` block and place the image somewhere under `assets/`.

Link metadata, poster images, and syntax tokens are prepared by posting tools and stored with the post; the website displays what they supply. You can fill these fields in by hand too.

## OpenMoji

OpenMoji SVG assets are vendored in `assets/openmoji/`, so posts can use crisp local emoji art when `features.openmoji` is enabled.

OpenMoji assets are licensed under CC BY-SA 4.0. Keep OpenMoji attribution enabled when using those assets.
