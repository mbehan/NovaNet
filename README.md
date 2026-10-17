# NovaNet

NovaNet gives you the easy posting feel of social media on a website you own. Share short posts, blogs, photos, videos, links, and code. Friends can visit your domain or follow along through RSS.

The intended way to post is through the **companion iOS app** but if you're interested you can do everything manually however you want - it is *your* site after all.

The website itself is plain HTML, CSS and JavaScript and you can host it anywhere.

## Get Started Quickly

1. **Copy the `site/` folder** from a [published release](https://github.com/mbehan/NovaNet/releases) into a folder of your own. Download and extract the release source archive; no Git or GitHub account is needed. Forking or cloning the repository is another supported option, useful for Git-based updates.
2. **Make it yours.** Edit `site/config.json` with your name, bio, links, and photos. Set `site.url` to your public website address, including any path such as `/NovaNet`.
3. **Prepare and publish your site.** The app will prepare page metadata and feeds. Until that workflow is ready, the [manual guide](MANUAL_EDITING.md#setup) explains how to finish setup and preview. Publish the contents of `site/` to your static host.

Everything your website needs lives in [site/](site/), with an empty feed ready for your first post. The sample posts and alternate designs stay in `demo/`; guides and development tools stay outside the published site. The copied folder can have any name and needs no path edits. Keep all its files, including `VERSION` and asset licence credits.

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

Try a different `theme.postColors` list, or set `theme.radii.card` to `"8px"` for smaller corners. Leave `profile.handle` empty to show your name instead. Replace the placeholder silhouette with your own photo and update `profile.photoAlt` to describe it.

Compare the [default config](demo/config.json) and [alternate config](demo/config_alternate.json) for two different looks using the same code and posts: colourful and playful, or light and quiet. You can [preview both demos](MANUAL_EDITING.md#previewing) before setting up your own site.

Want to go further? Your `site/index.html` is yours to tweak. Keep its `#profile`, `#posts`, and `#site-footer` elements and the shared script/style links. You can edit `site/style.css` and `site/script.js` too; changes to those shared files may need merging when you take updates.

## Posting

Write, add photos or other media, and continue a thought in a thread — that's the experience we're building for the iOS app. It will handle post data, media preparation, link previews, code highlighting, page metadata, and feeds.

Prefer working with files yourself? You can [hand-edit posts and generate feeds with the included script](MANUAL_EDITING.md). Text supports `*emphasis*`, `[plain-label links](https://example.com)`, and single-backtick inline code, all within one line. Building another posting tool? The [client specification](CLIENT_APPLICATION_SPEC.md) defines the file contracts.

## Taking Updates

Your posts, config, HTML, and media belong to you, whether you copied the folder or forked the repository.

Read [CHANGELOG.md](CHANGELOG.md) for changes since your folder's `VERSION`. Copied sites can adopt shared files from a newer release while preserving personal files; forks can use GitHub's **Sync fork → Update branch**. Both paths include any listed follow-up steps and a preview before publishing. [UPDATING.md](UPDATING.md) explains both workflows.

## Versioning

The current release is **0.4.2**, tagged as `v0.4.2`. [site/VERSION](site/VERSION) identifies the implementation; the client specification shares that version, and release tags preserve both together.

Before `1.0.0`, patches are compatible fixes and documentation changes; minor releases add features and may break contracts. After `1.0.0`, breaking changes require a major release. Release notes explain required changes, and released tags stay fixed. Keep `site/VERSION` unchanged when posting or editing your config.

## Credits

The local emoji artwork and default globe favicons come from [OpenMoji](https://openmoji.org/), licensed under CC BY-SA 4.0.
