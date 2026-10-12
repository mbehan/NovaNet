# Updating Your NovaNet Site

Fork NovaNet, add your personal files, and take updates when you want them. Git is needed for this update workflow; file-editing clients and static hosting can still work without Git.

## Who Owns Which Files?

| Files | Owner and update behaviour |
| --- | --- |
| `script.js`, `style.css`, `assets/openmoji/` | Shared implementation. Sync fork brings in changes; edits to these files may need conflict resolution. |
| `VERSION`, product docs, `demo/`, existing maintenance tools | Shared release files. Examples can change without changing personal content. |
| Root `index.html` | An initial welcome page, replaced by your site shell during setup. NovaNet keeps the upstream placeholder unchanged after its first release. |
| Root `config.json`, `posts.json`, `feeds/` | Your site. Add and commit them in your fork; NovaNet does not maintain files at these paths. |
| `assets/site/` and other personal media outside `assets/openmoji/` and `demo/` | Your site. NovaNet releases must not introduce files at personal paths. |
| Host-specific files such as `CNAME`, other personal pages | Optional site files. Preserve them during updates. |

Absence from the upstream repository does not mean ignored by Git. Keep personal source files, HTML, media, and generated feeds tracked in your own repository. Changing posts or config does not change `VERSION`.

The welcome page makes a fresh fork usable straight away, with links to the demo and setup guide. During explicit setup, copy `demo/index.html` over it and adjust the shared script/style links as described in README. Its `novanet-page` meta marker identifies it as a welcome page, not a personal renderer shell. Clients must offer setup rather than treating it as a complete site.

Once replaced, your `index.html` belongs to your site. Clients update its marked metadata, font and favicon links while preserving custom markup. Shared rendering and styling arrive through `script.js` and `style.css`. A changed example page does not automatically replace your page. Keep the upstream welcome page and its self-contained styles fixed in future releases; maintain evolving examples and instructions under `demo/` and in the docs instead.

## The Normal Path: Sync Fork

1. Save and commit your work. Read the changes since the `VERSION` you currently use in [CHANGELOG.md](CHANGELOG.md), including any HTML changes, data migrations, or feed regeneration requirements. If working locally, push your changes and bring the GitHub branch up to date first.
2. In your fork on GitHub, choose **Sync fork > Update branch**. This adopts upstream `main`, not an individual release tag. If GitHub reports conflicts, resolve them through its pull-request workflow or work locally; preserve your personal changes.
3. Complete any required migration or regeneration before publishing. A conforming client prepares the final static files; the current optional helper is `python3 scripts/update-site.py`. The website needs no Action or host build.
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
- The layout classes and accessible markup shown in `demo/index.html` for the standard design. Additional custom markup is welcome.

NovaNet should preserve this contract across compatible releases. Optional example changes are labelled optional. Required changes are breaking and need migration instructions with before/after snippets, the affected elements, and advice for retaining custom HTML. Before `1.0.0` these require a minor release; after `1.0.0` they require a major release.

Owners apply required shell changes to their own HTML. Clients must not replace a customised page with the latest example when opening or saving a site. Product upgrades are separate from ordinary file editing.

## One-Time Migration From 0.1.0

Version 0.1.0 tracked starter data at the root. Version 0.2.0 moves that data and non-shared media into `demo/`. Git may follow those moves and move personal edits into the demo, report modify/delete conflicts, or remove unchanged root files. Use a reviewed local migration for this first transition, before adopting the normal Sync fork path.

1. Commit all personal work and create a backup branch (`git branch site-before-0.2.0`). Keep a separate copy of the complete site files too, including any untracked media.
2. Fetch the published `v0.2.0` tag, create an update branch, and merge it with `--no-ff --no-commit` as above. A conflict is a point to review, not a reason to discard personal commits.
3. Restore the personal root files from the backup, keeping your original paths and HTML. For the standard 0.1.0 layout:

   ```sh
   git restore --source=site-before-0.2.0 --staged --worktree -- index.html config.json posts.json feeds assets
   git restore --source=v0.2.0 --staged --worktree -- assets/openmoji demo
   ```

   The first command restores your assets; the second puts shared icons and examples at their release versions. Restore any other personal files affected by the move. The old `sandbox.html` and `config_sandbox.json` preview files are no longer part of NovaNet; retain copies of any customisations before discarding them. Check that the demo contains the release's examples rather than personal data. Existing media paths outside `assets/openmoji/` can stay as they are; moving everything into `assets/site/` is optional.
4. Keep the updated shared code, docs, helper and workflow. Your root HTML already links `script.js` and `style.css` correctly, so it does not need the demo's `../` paths. No post-data or config-key migration is required by this release.
5. Run `python3 scripts/update-site.py` (or equivalent client generation) to refresh root metadata and both feeds. Verify IDs, source order, thread relationships, config values, custom HTML, and local asset references against your backup.
6. Preview and commit the merge and completed output. Retain the backup until the deployed site is checked.

For a site with unrelated history, such as the older mbehan.com deployment, the preferred initial migration is a new branch based on a NovaNet release, followed by an import of personal data. Retain the old site history separately; replacing a deployment branch is a separate, explicit step.

## Preparing NovaNet Releases

Shared work is developed and reviewed on branches. Merge completed, validated releases into `main`; avoid publishing intermediate implementation commits there. Update `VERSION`, the client spec, README and changelog together, and annotate the release tag. Keep released tags fixed.

Every release states whether existing HTML needs changes, whether data needs migration, and whether generated output needs refreshing. Validate an update against a personalised repository retaining NovaNet history, checking that Sync fork's equivalent merge preserves personal files and that the completed static site works. Include customised HTML in that check.

The existing updater and Action remain temporary conveniences until clients implement metadata/feed generation. They are not a dependency of the update contract. No publishing automation, server, or new build step is required.
