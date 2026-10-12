# NovaNet

A little home on the internet. Yours to make your own.

NovaNet gives you the easy posting feel of social media on a website you own. Share short posts, longer thoughts, photos, videos, links, and code. Friends can visit your domain or follow along through RSS. No algorithm, no engagement machine.

The intended way to post is through the **companion iOS app**. It will take care of the files behind the scenes, leaving you to write and share. We're still developing that workflow; app setup and posting instructions will follow.

The website itself is plain HTML, CSS, JavaScript, and JSON. It runs on any static host, with no database, server app, or build step.

## Get Started Quickly

1. **Fork this repository** to make your own copy and keep access to NovaNet updates.
2. **Make it yours.** Edit `site/config.json` with your name, bio, links, and photos. Set `site.url` to your public website address, including any path such as `/NovaNet`.
3. **Prepare and publish your site.** The app will prepare page metadata and feeds. Until that workflow is ready, the [manual guide](MANUAL_EDITING.md#setup) explains how to finish setup and preview. Publish the contents of `site/` to your static host.

Everything your website needs lives in [site/](site/), with an empty feed ready for your first post. The sample posts and alternate designs stay in `demo/`; guides and development tools stay outside the published site. No copying or path edits needed.

Opening the repository root shows a welcome page with links to your site, the demos, and setup guidance.

For **GitHub Pages**, choose **Settings → Pages → GitHub Actions** and use the included publishing workflow. It uploads only `site/`, as-is. [Other static hosts work too](MANUAL_EDITING.md#publishing).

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

Try a different `theme.postColors` list, or set `theme.radii.card` to `"8px"` for smaller corners. Leave `profile.handle` empty to show your name instead. Replace the placeholder silhouette with your own photo and update `profile.photoAlt` to describe it.

Compare the [default config](demo/config.json) and [alternate config](demo/config_alternate.json) for two different looks using the same code and posts: colourful and playful, or light and quiet. You can [preview both demos](MANUAL_EDITING.md#previewing) before setting up your own site.

Want to go further? Your `site/index.html` is yours to tweak. Keep its `#profile`, `#posts`, and `#site-footer` elements and the shared script/style links. You can edit `site/style.css` and `site/script.js` too; changes to those shared files may need merging when you take updates.

## Posting

Write, add photos or other media, and continue a thought in a thread — that's the experience we're building for the iOS app. It will handle post data, media preparation, link previews, code highlighting, page metadata, and feeds.

Prefer working with files yourself? You can [hand-edit posts and generate feeds with the included script](MANUAL_EDITING.md). Building another posting tool? The [client specification](CLIENT_APPLICATION_SPEC.md) defines the file contracts.

## Taking Updates

Your posts, config, HTML, and media live in `site/` in your fork. NovaNet keeps these initial personal files fixed upstream and evolves its examples separately, so updates leave your content alone.

Read [CHANGELOG.md](CHANGELOG.md), then use GitHub's **Sync fork → Update branch**. Complete any listed follow-up steps and preview before publishing. [UPDATING.md](UPDATING.md) explains the details.

## Versioning

This checkout prepares **0.2.0**, which is not yet tagged. [site/VERSION](site/VERSION) identifies the implementation; the client specification shares that version, and release tags preserve both together.

Before `1.0.0`, patches are compatible fixes and documentation changes; minor releases add features and may break contracts. After `1.0.0`, breaking changes require a major release. Release notes explain required changes, and released tags stay fixed. Keep `site/VERSION` unchanged when posting or editing your config.

## Credits

The local emoji artwork comes from [OpenMoji](https://openmoji.org/), licensed under CC BY-SA 4.0. Keep its footer attribution when using it.
