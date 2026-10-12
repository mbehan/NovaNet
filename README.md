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
    <td>The default config is used by https://mbehan.com</td>
    <td>A sample alternative config</td>
  </tr>
</table>

Post quickly from anywhere with the NovaNet iOS app. There's no algorithm, no lock-in, no engagement machine. Your internet friends can visit your domain or subscribe to your RSS feed like the good old days.

## What is NovaNet?

- It is a static website: HTML, CSS, JavaScript, and some images.
- Posts live in `posts.json`, simplifying posting from the iOS app or potentially other tools.
- The look and feel is driven by `config.json`.
- RSS and JSON Feed are generated for you.

## Customisation

Start with `config.json`. That is where most of the personality lives:

- Site title, description, URL, and language.
- Profile name, bio, photo, location, and links.
- Toggle features on or off - like post emoji and emoji-based tagging/filtering.
- Fonts and optional font stylesheet.
- Colours for the page, panels, text, controls, shadows, and post cards.
- Type sizes and border radii.
- Customise interface text.

If you want to safely try a different style, edit `config_sandbox.json` and open `sandbox.html`. Same site, different outfit, including when you open a post.

If you want to go further, edit `index.html`, `style.css`, and `script.js`. As long as the site still understands `posts.json`, it can stay compatible with the app-based posting flow.

## Get Started Quickly

The easiest path is to fork this repo and let GitHub Pages host it.

1. Fork this repo on GitHub.
2. In GitHub, open **Settings > Pages**.
3. Set the source to your main branch and the project root.
4. Save, wait a minute, and visit the Pages URL GitHub gives you.
5. Start tweaking `config.json` with your own profile details and design.

Most visual changes come straight from `config.json`. The included GitHub Action runs `scripts/update-site.py` when config or posts change, then commits updated page metadata and feeds back to your repo.

This quick setup assumes you are editing files directly in GitHub. If you prefer editing locally, or if Actions are disabled in your fork, the local workflow is covered later.

## Publish With GitHub Pages

Set `site.url` in `config.json` to your GitHub Pages public URL, or your custom domain if you have configured one.

Commit your changes. If you are editing on GitHub with Actions enabled, NovaNet will update the page metadata and feeds for you.

The iOS app works by committing to your GitHub repo, so GitHub Pages, or something that you can automatically deploy to from a GitHub repo, is the easiest setup if you want quick posting from the app. NovaNet does not require GitHub though; you can do it all from the Raspberry Pi you have velcroed to the underside of your desk if you're into that sort of thing.

## Posting

Posts live in `posts.json`. The companion iOS app updates that file and uploads related assets, giving you a quick posting experience that feels familiar from social apps.

App setup and posting instructions:

```text
TODO: Add iOS app setup, authentication, and posting workflow.
```

You can also edit `posts.json` directly or build your own posting tool. NovaNet does not care where the JSON came from as long as the shape is right.

A basic post looks like this:

```json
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
```

Supported content blocks:

- `paragraph` with `text`
- `quote` with `text`
- `code` with `code`, optional `language`, optional `label`, and optional highlighting `tokens`
- `image` with `src` and optional `alt`
- `video` with `src`, optional `poster`, optional `alt`, and optional `typeHint`
- `link` with `url`, optional `title`, optional `description`, optional `site`, and optional `image`

If you are editing directly in GitHub, commit the change and let the included Action update the page metadata and feeds. If you are editing locally or not using Actions, the next section has the extra step.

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

**For future posting tools:** choose a highlighter for the supported languages, map its output to these token types, and store the resulting tokens directly in the code block. Generate or refresh tokens whenever code changes, preserve the plain source exactly, and omit tokens when highlighting is unavailable. Include this contract in the forthcoming external-tool requirements. NovaNet itself does not generate tokens or require a highlighting toolchain.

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

To preview locally, serve the folder with any static file server:

```sh
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## Project Structure

- `index.html` - the main page shell
- `config.json` - site settings, profile content, assets, feature flags, labels, and theme
- `config_sandbox.json` - alternate config for trying design changes
- `sandbox.html` - preview page that loads the sandbox config
- `script.js` - post loading, rendering, routing, filtering, and lightweight markdown rendering
- `style.css` - the visual design
- `posts.json` - the canonical post data
- `assets/` - profile image, post media, favicons, link-preview images, and vendored OpenMoji SVGs
- `feeds/` - generated RSS and JSON Feed files
- `scripts/update-site.py` - applies config to static metadata and regenerates feeds
- `.github/workflows/update-site.yml` - GitHub Action that runs the update script and commits page metadata/feed changes

## Link Previews And Video Posters

Link previews and video posters live directly in `posts.json`.

For link previews, add `title`, `description`, `site`, and `image` to a `link` block. If you only provide `url`, NovaNet still renders a simple link card.

For video previews, add `poster` to a `video` block and place the image somewhere under `assets/`.

Your NovaNet website does not fetch Open Graph metadata or generate video posters by itself but the iOS app does when creating posts.

## OpenMoji

OpenMoji SVG assets are vendored in `assets/openmoji/`, so posts can use crisp local emoji art when `features.openmoji` is enabled.

OpenMoji assets are licensed under CC BY-SA 4.0. Keep OpenMoji attribution enabled when using those assets.
