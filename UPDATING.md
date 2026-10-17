# Updating Your NovaNet Site

Copy NovaNet's `site/` folder or fork the repository, personalise your website, and take updates when you want them. Both are supported. Publish only the website folder's contents. Copy-based updates need no Git history; forks can use Sync fork or tagged merges.

## Who Owns Which Files?

| Files | Owner and update behaviour |
| --- | --- |
| `site/script.js`, `site/style.css`, `site/assets/openmoji/` | Shared implementation. Sync fork brings in changes; custom edits may need conflict resolution. |
| `site/VERSION`, root welcome `index.html`, product docs, `demo/`, `scripts/update-site.py` | Shared release files. Examples change without changing personal content. |
| `site/index.html` | Your page shell, initially supplied by NovaNet. Keep its upstream baseline fixed after release; clients preserve your custom markup. |
| `site/config.json`, `site/posts.json`, `site/feeds/` | Your settings, ordered posts, and generated output. NovaNet supplies initial files with an empty feed, then leaves them fixed upstream. |
| `site/assets/site/` and other personal media outside shared icons | Your site. NovaNet must not add or change files at personal paths after release. |
| `site/CNAME` and other host-specific files or personal pages | Optional personal files. Preserve them during updates. |

The table uses repository paths; in a copied website, omit the leading `site/`. Root welcome pages, docs, demos, and scripts stay outside the website. If using Git, keep your website files tracked. Changing posts or config does not change `site/VERSION`. A complete website export contains the contents of `site/`; it does not need the surrounding docs, tools, or demos.

Keeping initial personal files fixed is an upstream maintenance rule. Do not regenerate the initial feeds, refresh the supplied profile photo, add settings to the initial config, or revise the initial shell in ordinary releases. Evolve sample data and alternate designs in `demo/`, and optional setting defaults in shared code. Required changes need explicit release instructions for owners or clients rather than overwriting personal files.

Clients update managed metadata, font and favicon links in the site's existing HTML, preserving custom markup. Shared rendering and styling arrive through JavaScript and CSS. An updated demo page does not replace your page.

## Updating A Copied Website

1. Back up your complete website and read its `VERSION`. Download and extract the desired published release, then read the changelog for every intervening release, including required HTML changes, data migrations, and output regeneration.
2. Compare the old release, the new release, and your own files. Adopt the new `script.js`, `style.css`, and complete `assets/openmoji/` directory, merging any edits you made to shared files. Replace only the shared icon directory when removing obsolete shared icons; preserve personal assets elsewhere. Keep bundled attribution and licence files.
3. Preserve your `index.html`, `config.json`, ordered `posts.json`, `feeds/`, `assets/site/`, other personal media/pages, and hosting files. Do not copy the new release's whole `site/` over your existing website: its starter files are not your content. Apply required shell or data changes deliberately to your own files.
4. Use a conforming client or the target release's standalone `update-site.py --site-dir /path/to/my-website` when output regeneration is required. Keep the helper outside the published folder. Set `VERSION` to the adopted release once its implementation and required migrations are in place; changing that file alone is not an upgrade.
5. Preview the completed folder over HTTP, checking your feed, post details, media, custom HTML, and layout. Publish the completed files through your host, retaining the backup until the live update is verified.

No upstream remote, GitHub fork relationship, or NovaNet commit ancestry is needed. Keep an unmodified copy of your installed release outside the website if you customise shared code; it makes later comparisons easier. You can keep a copied site in your own Git repository without importing NovaNet history.

## Updating A Fork: Sync Fork

1. Save and commit your work. Read the changes since the `site/VERSION` you currently use in [CHANGELOG.md](CHANGELOG.md), including any HTML changes, data migrations, or feed regeneration requirements. If working locally, push your changes and bring the GitHub branch up to date first.
2. In your fork on GitHub, choose **Sync fork > Update branch**. This adopts upstream `main`, not an individual release tag. If GitHub reports conflicts, resolve them through its pull-request workflow or work locally; preserve your personal changes.
3. Complete any required migration or regeneration before publishing. A conforming client prepares the final static files; the current optional helper is `python3 scripts/update-site.py`. The website needs no generator during deployment. Your host or external publishing tool publishes the completed contents of `site/`.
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
git merge --no-ff --no-commit v0.4.0
```

Use the release you want in place of `v0.4.0`; it must have been published and tagged. Resolve conflicts and complete the release's instructions before committing. Keep the merge commit when integrating the update branch so future updates retain NovaNet ancestry. A copied or template-created site without that history uses the copy-based update process above; it does not need to import NovaNet ancestry.

## HTML Compatibility

The current shell contract requires:

- One `#profile` mount for the profile, one `#posts` mount for posts, and one `#site-footer` mount for the footer.
- The shared stylesheet and renderer linked at paths that work from your page. Load the classic `script.js` after those mounts; it reads its script element's optional `data-config-path` and loads `posts.json` relative to the page.
- The config-managed head elements documented in [the client specification](CLIENT_APPLICATION_SPEC.md#92-managed-html-head), including the font and favicon markers.
- The layout classes and accessible markup shown in `site/index.html` and `demo/index.html` for the standard design. Additional custom markup is welcome.

NovaNet should preserve this contract across compatible releases. Optional example changes are labelled optional. Required changes are breaking and need migration instructions with before/after snippets, the affected elements, and advice for retaining custom HTML. Before `1.0.0` these require a minor release; after `1.0.0` they require a major release.

Owners apply required shell changes to their own HTML. Clients must not replace a customised page with the latest example when opening or saving a site. Product upgrades are separate from ordinary file editing.

## Bringing An Existing Site To NovaNet

For a site with unrelated history, copy the release's `site/` into a separate working folder or branch and follow the [setup guide](MANUAL_EDITING.md#setup), importing compatible config, posts, and personal assets. Starting a branch based on NovaNet history is optional if you want future upstream merges. Prepare metadata and feeds, then preview the completed site. Retain the old site history separately; replacing a deployment branch is a separate, explicit step.

## Preparing NovaNet Releases

GitHub's Sync fork follows `main`, so keep work for an unfinished release on development branches. Only merge the completed, validated release into `main`, so site owners receive the combined changes together.

Before starting a new feature, agree whether it is a standalone release or part of a larger release, and which branch will hold it. Agents must prompt for that decision before making any file edits for the feature, unless the arrangement has already been explicitly agreed in the current conversation.

The default process for a release containing several changes is:

1. Create a release branch from `main`, for example `release/0.3.0`, or use the existing branch for that release. It holds the combined work until publication.
2. Develop small, related changes directly on the release branch. Use separate feature branches for substantial or independent changes, concurrent work, separate review, or features that might be postponed. Merge each completed feature into the release branch. Branch dependent features from the release branch containing their prerequisites; independent features can start from `main`.
3. Validate the combined release, including interactions between features and an update into a temporary personalised descendant fixture. Once the scope is settled, choose the version for the combined changes and align `site/VERSION`, the client specification's heading/version declaration, the README release reference, and the changelog. Before `1.0.0`, any new feature or contract change requires a minor release; a release containing only compatible fixes and documentation clarifications uses a patch release.
4. Merge the completed release branch into `main` and create an annotated `vX.Y.Z` tag on the resulting release commit. Keep released tags fixed.

Separate branches per feature are optional. For a small release developed sequentially, one development branch can serve as the release branch; no additional integration branch is required. Features intended for a later release stay outside the current release branch.

Every release states whether existing HTML needs changes, whether data needs migration, and whether generated output needs refreshing. Build a temporary personalised repository from a NovaNet release, using fictional settings, posts, media, and customised HTML while retaining NovaNet history. Validate that Sync fork's equivalent merge preserves those personal files and that the completed static site works. Also validate a copied `site/` outside any repository: prepare fictional config/posts and output, preview it in isolation, and exercise the copy-based upgrade while preserving personal files. Keep actual consumer repositories and deployments separate from product release validation.

The current updater remains a temporary manual convenience until clients implement metadata/feed generation. Refresh demo output locally with `python3 scripts/update-site.py --site-dir demo` and review it before merging a release. Hosting setup and publishing belong to the chosen host or external tooling, outside the client file-editing contract.
