# NovaNet

NovaNet gives you the easy posting feel of social media on a website you own. Share short posts, blogs, photos, videos, links, and code. Friends can visit your domain or follow along through RSS.

The intended way to post is through the **companion iOS app** but if you're interested you can do everything manually however you want - it is *your* site after all.

The website itself is plain HTML, CSS and JavaScript and you can host it anywhere.

## Get Started Quickly

1. Open **[novanet-template](https://github.com/mbehan/novanet-template)** on GitHub and choose **Use this template → Create a new repository**. This creates your own independent repository with the complete website at its root.
2. **Make it yours.** Edit `config.json` in your website folder with your name, bio, links, and photos. Set `site.url` to your public website address, including any path such as `/my-website`.
3. **Prepare and publish your site.** The app will prepare page metadata and feeds. Until that workflow is ready, the [manual guide](MANUAL_EDITING.md#setup) explains how to finish setup and preview. Publish your website folder's contents to your static host; for `novanet-template`, that is the repository root.

Everything your website needs lives in [site/](site/), with an empty feed ready for your first post. The sample posts and alternate designs stay in `demo/`; guides and development tools stay outside the published site. The copied folder can have any name and needs no path edits. Keep all its files, including `VERSION` and asset licence credits.

This repository is for NovaNet development and documentation. The template receives the same website files and matching release tags, starting at `v0.4.2`. Paths below use this product's `site/` layout; omit that prefix in a template checkout.

Advanced/developer option: fork or clone this NovaNet product repository to work on the shared implementation, demos, or tools; its website lives in `site/`. For manual setup without GitHub, download the [template release files](https://github.com/mbehan/novanet-template/tags) or copy `site/` from a [product release](https://github.com/mbehan/NovaNet/tags). See the [manual guide](MANUAL_EDITING.md#setup) for those alternatives.

Opening the repository root shows a welcome page with links to your site, the demos, and setup guidance.

Hosting setup and publishing are handled by your chosen host or external tooling. See the [manual guide](MANUAL_EDITING.md#publishing) for the folder to publish.

## Make It Your Own

Most changes only need `site/config.json`:

| Section | What you can change |
| --- | --- |
| `site` | Page title, description, public URL, and language |
| `profile` | Name, handle, bio, location, and links |
| `assets` | Profile photo and favicons |
| `theme` | Fonts, colours, text sizes, shadows, and rounded corners |
| `features` | Emoji artwork, filtering, and hover effects |
| `labels` | Button labels and other interface wording |

Try a different `theme.postBackgrounds` list, or set `theme.radii.card` to `"8px"` for smaller corners. Leave `profile.handle` empty to show your name instead. Replace the placeholder silhouette with your own photo and update `profile.photoAlt` to describe it.

Theme colours use page, post and inverse background/text pairs. Secondary colours derive from those roles; syntax colours and shadows are configurable too. See [theme colours and migration](docs/theme-colours.md) for the relationships and 0.4.x mapping.

Text sizes have eleven primary settings for profile, bio, posts, code and emoji. Optional advanced overrides provide finer control without filling everyday settings with every label size. See [text sizes and migration](docs/text-sizes.md).

Button text, dates, counts and accessibility descriptions can be customised through optional [labels and wording](docs/labels.md), including whole-phrase templates for dynamic text.

The starter lists all fixed base labels, and fixed fallbacks use those same starter values. Automatic text-size overrides and extra plural forms stay optional. Building a config editor? The versioned [configuration reference](docs/configuration-reference.md) provides labels, defaults and automatic relationships, including settings absent from an owner's config. It stays in product documentation rather than in each website.

Compare the [default config](demo/config.json) and [alternate config](demo/config_alternate.json) for two different looks using the same code and posts: colourful and playful, or light and quiet. You can [preview both demos](MANUAL_EDITING.md#previewing) before setting up your own site.

Want to go further? Your `site/index.html` is yours to tweak. Keep its `#profile`, `#posts`, and `#site-footer` elements and the shared script/style links. You can edit `site/style.css` and `site/script.js` too; changes to those shared files may need merging when you take updates.

## Posting

Write, add photos or other media, and continue a thought in a thread — that's the experience we're building for the iOS app. It will handle post data, media preparation, link previews, code highlighting, page metadata, and feeds.

Photos and videos can have an optional plain-text `caption`, for example `{"type": "image", "src": "assets/site/photo.jpg", "alt": "A coastal path", "caption": "The walk home"}`. Single-media posts show captions over their feed previews; post details show captions beneath each photo or video. Captions stay separate from alternative text.

Prefer working with files yourself? You can [hand-edit posts and generate feeds with the included script](MANUAL_EDITING.md). Text supports `*emphasis*`, `[plain-label links](https://example.com)`, and single-backtick inline code, all within one line. Building another posting tool? The [client specification](CLIENT_APPLICATION_SPEC.md) defines the file contracts.

## Taking Updates

Your posts, config, HTML, and media belong to you, whether you created a repository from the template or copied the website files.

Read [CHANGELOG.md](CHANGELOG.md) for changes since your folder's `VERSION`. Repositories created with **Use this template** have independent history and use the same copy-based update process as downloaded sites: adopt shared files from a newer release while preserving personal files. They do not have GitHub's **Sync fork** update path. Existing forks can continue using their current upstream and layout. Complete any listed follow-up steps and preview before publishing. [UPDATING.md](UPDATING.md) explains the workflows.

## Versioning

The release in preparation is **0.8.0** (planned tag `v0.8.0`); the latest published release is **0.7.0**. [site/VERSION](site/VERSION) identifies the implementation; the client specification and configuration reference share that version, and release tags preserve them together. The website template uses the same tag and root `VERSION`, including for documentation-only patches.

Before `1.0.0`, patches are compatible fixes and documentation changes; minor releases add features and may break contracts. After `1.0.0`, breaking changes require a major release. [CHANGELOG.md](CHANGELOG.md) records required changes, and released tags stay fixed. Publication consists of pushing and verifying both repositories’ release branches and annotated tags; GitHub release pages are optional. Keep `site/VERSION` unchanged when posting or editing your config.

## Credits

The local emoji artwork and default globe favicons come from [OpenMoji](https://openmoji.org/), licensed under CC BY-SA 4.0.
