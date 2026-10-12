# Updating Your NovaNet Site

Fork NovaNet, personalise `site/`, and take updates when you want them. Publish only that folder's contents. Git is needed for this update workflow; file-editing clients and static hosting can still work without Git.

## Who Owns Which Files?

| Files | Owner and update behaviour |
| --- | --- |
| `site/script.js`, `site/style.css`, `site/assets/openmoji/` | Shared implementation. Sync fork brings in changes; custom edits may need conflict resolution. |
| `site/VERSION`, root welcome `index.html`, product docs, `demo/`, maintenance and optional hosting workflows | Shared release files. Examples change without changing personal content. |
| `site/index.html` | Your page shell, initially supplied by NovaNet. Keep its upstream baseline fixed after release; clients preserve your custom markup. |
| `site/config.json`, `site/posts.json`, `site/feeds/` | Your settings, ordered posts, and generated output. NovaNet supplies initial files with an empty feed, then leaves them fixed upstream. |
| `site/assets/site/` and other personal media outside shared icons | Your site. NovaNet must not add or change files at personal paths after release. |
| `site/CNAME` and other host-specific files or personal pages | Optional personal files. Preserve them during updates. |

All files remain tracked in your fork. No copying or path editing is needed during setup. Changing posts or config does not change `site/VERSION`. A complete website export contains the contents of `site/`; it does not need the surrounding docs, tools, workflows, or demos.

Keeping initial personal files fixed is an upstream maintenance rule. Do not regenerate the initial feeds, refresh the supplied profile photo, add settings to the initial config, or revise the initial shell in ordinary releases. Evolve sample data and alternate designs in `demo/`, and optional setting defaults in shared code. Required changes need explicit release instructions for owners or clients rather than overwriting personal files.

Clients update managed metadata, font and favicon links in the site's existing HTML, preserving custom markup. Shared rendering and styling arrive through JavaScript and CSS. An updated demo page does not replace your page.

## The Normal Path: Sync Fork

1. Save and commit your work. Read the changes since the `site/VERSION` you currently use in [CHANGELOG.md](CHANGELOG.md), including any HTML changes, data migrations, or feed regeneration requirements. If working locally, push your changes and bring the GitHub branch up to date first.
2. In your fork on GitHub, choose **Sync fork > Update branch**. This adopts upstream `main`, not an individual release tag. If GitHub reports conflicts, resolve them through its pull-request workflow or work locally; preserve your personal changes.
3. Complete any required migration or regeneration before publishing. A conforming client prepares the final static files; the current optional helper is `python3 scripts/update-site.py`. The website needs no generator during deployment. The optional Pages workflow uploads the completed `site/` as-is.
4. Preview the feed, relevant details, media, and layout. Commit any required follow-up files, then publish as usual.

Compatible renderer or style fixes may need no additional steps. A release changing generated feed behaviour requires regenerating both feeds even if `posts.json` is unchanged. A new optional setting should work through defaults until you choose to configure it.

If pushing to your hosting branch deploys immediately, use a separate update/preview branch or temporarily pause automatic deployment for releases requiring further steps. Syncing code alone does not make an incomplete migration ready to publish.

## Choosing A Particular Release

Owners who want to stay on a particular release can fetch and merge its tag locally instead of syncing to `main`. Configure `upstream` once if it is not already present:

```sh
git remote add upstream https://github.com/mbehan/NovaNet.git
```

Start with a clean working tree, then:

```sh
git fetch upstream --tags
git switch -c update-novanet
git merge --no-ff --no-commit v0.2.0
```

Use the release you want in place of `v0.2.0`; it must have been published and tagged. Resolve conflicts and complete the release's instructions before committing. Keep the merge commit when integrating the update branch so future updates retain NovaNet ancestry. An archive or template-created repository without that history needs an explicit initial migration rather than this normal merge recipe.

## HTML Compatibility

The current shell contract requires:

- One `#profile` mount for the profile, one `#posts` mount for posts, and one `#site-footer` mount for the footer.
- The shared stylesheet and renderer linked at paths that work from your page. Load the classic `script.js` after those mounts; it reads its script element's optional `data-config-path` and loads `posts.json` relative to the page.
- The config-managed head elements documented in [the client specification](CLIENT_APPLICATION_SPEC.md#92-managed-html-head), including the font and favicon markers.
- The layout classes and accessible markup shown in `site/index.html` and `demo/index.html` for the standard design. Additional custom markup is welcome.

NovaNet should preserve this contract across compatible releases. Optional example changes are labelled optional. Required changes are breaking and need migration instructions with before/after snippets, the affected elements, and advice for retaining custom HTML. Before `1.0.0` these require a minor release; after `1.0.0` they require a major release.

Owners apply required shell changes to their own HTML. Clients must not replace a customised page with the latest example when opening or saving a site. Product upgrades are separate from ordinary file editing.

## Bringing An Existing Site To NovaNet

For a site with unrelated history, such as the older mbehan.com deployment, start a new branch based on a NovaNet release and follow the [setup guide](MANUAL_EDITING.md#setup), importing compatible config, posts, and personal assets. Prepare metadata and feeds, then preview the completed site. Retain the old site history separately; replacing a deployment branch is a separate, explicit step.

## Preparing NovaNet Releases

Shared work is developed and reviewed on branches. Merge completed, validated releases into `main`; avoid publishing intermediate implementation commits there. Update `site/VERSION`, the client spec, README and changelog together, and annotate the release tag. Keep released tags fixed.

Every release states whether existing HTML needs changes, whether data needs migration, and whether generated output needs refreshing. Validate an update against a personalised repository retaining NovaNet history, checking that Sync fork's equivalent merge preserves personal files and that the completed static site works. Include customised HTML in that check.

The current updater remains a temporary manual convenience until clients implement metadata/feed generation; the maintenance Action handles demos only. The optional GitHub Pages workflow publishes complete files without generating them. Other hosts can deploy `site/` directly. Neither workflow is part of the client file-editing contract.
