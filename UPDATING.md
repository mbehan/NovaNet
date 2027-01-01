# Updating Your NovaNet Site

The standard way to start a NovaNet website is to open **[novanet-template](https://github.com/mbehan/novanet-template)** on GitHub and choose **Use this template → Create a new repository**. The complete website lives at your new repository's root. Your repository has independent history and takes updates through the [copy-based process below](#updating-a-template-created-or-copied-website). Personalise your website and take updates when you want them. Publish only the website folder's contents. [GitHub's template guide](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-repository-from-a-template) explains repository creation.

Downloading the template release files or copying NovaNet's `site/` folder remains a supported manual alternative; copy-based updates need no Git history. Forking or cloning the main NovaNet product repository is an advanced/developer option with a `site/` website layout. Existing product forks retain that layout and their existing update path.

## Who Owns Which Files?

| Files | Owner and update behaviour |
| --- | --- |
| `site/script.js`, `site/style.css`, `site/assets/openmoji/` | Shared implementation. Adopt these files from a published release; merge any custom edits. Existing forks can also use upstream merges. |
| `site/VERSION`, root welcome `index.html`, product docs, `demo/`, `scripts/update-site.py` | Shared release files. Examples change without changing personal content. |
| `site/posts-first-page.json`, `site/posts-index.json`, `site/posts-data/` | Optional site-owned output. Generate from the owner's posts when enabled. |
| `site/index.html` | Your page shell, initially supplied by NovaNet. Keep its upstream baseline fixed after release; clients preserve your custom markup. |
| `site/config.json`, `site/posts.json`, `site/pages.json`, `site/feeds/` | Your settings, ordered posts, pages, and generated output. NovaNet supplies initial files with an empty feed and no pages, then leaves them fixed upstream. |
| `site/assets/site/` and other personal media outside shared icons | Your site. NovaNet must not add or change files at personal paths after release. |
| `site/CNAME` and other host-specific files or personal pages | Optional personal files. Preserve them during updates. |

The table uses product repository paths; in a template checkout or copied website, omit the leading `site/`. The template contains the website plus its `.gitignore` and `LICENSE`; product welcome pages, docs, demos, and scripts stay in the product repository. If using Git, keep your website files tracked. Changing posts or config does not change the website's `VERSION`. A complete website export contains the contents of `site/`; it does not need the surrounding docs, tools, or demos.

Keeping initial personal files fixed is an upstream maintenance rule. Do not regenerate the initial feeds, refresh the supplied profile photo, add settings to the initial config, or revise the initial shell in ordinary releases. Evolve sample data and alternate designs in `demo/`, and optional setting defaults in shared code. Required changes need explicit release instructions for owners or clients rather than overwriting personal files.

For 0.7.0 only, the starter intentionally adds every fixed base label for discoverability, retaining the default wording. Existing sites need not add these keys. During ancestry-based merges, preserve the owner's labels and intentional omissions; never expand an existing config simply to match the starter. Automatic text-size overrides and optional extra plural categories remain omitted. Fixed omitted-key fallbacks now match starter values: review partial configs and preserve prior effective values explicitly when needed, then refresh affected output. The [versioned configuration reference](docs/configuration-reference.md) belongs to product documentation, outside the website and template export.

Clients update managed metadata, font and favicon links in the site's existing HTML, preserving custom markup. Shared rendering and styling arrive through JavaScript and CSS. An updated demo page does not replace your page.

## Updating A Template-Created Or Copied Website

This is the standard update path for repositories created with **Use this template**, downloaded template files, and copied product websites. Template creation starts a new history, so GitHub's **Sync fork** and ordinary upstream tag merges do not apply to these repositories. Keeping the site in Git still lets you review and commit updates on a separate branch.

1. Back up your complete website and read its `VERSION`. Download and extract the desired [template release](https://github.com/mbehan/novanet-template/tags) or product release, then read the [product changelog](CHANGELOG.md) for every intervening release, including required HTML changes, data migrations, and output regeneration. Template files are at the archive root; product website files are under `site/`.
2. Compare the old release, the new release, and your own files. Adopt the new `script.js`, `style.css`, and complete `assets/openmoji/` directory, merging any edits you made to shared files. Replace only the shared icon directory when removing obsolete shared icons; preserve personal assets elsewhere. Keep bundled attribution and licence files.
3. Preserve your `index.html`, `config.json`, ordered `posts.json`, `pages.json`, `feeds/`, `assets/site/`, other personal media/pages, and hosting files. Do not copy the new release's whole `site/` over your existing website: its starter files are not your content. Apply required shell or data changes deliberately to your own files.
4. Use a conforming client or the target release's standalone `update-site.py --site-dir /path/to/my-website` when output regeneration is required. Keep the helper outside the published folder. Set `VERSION` to the adopted release once its implementation and required migrations are in place; changing that file alone is not an upgrade.
5. Preview the completed folder over HTTP, checking your feed, post details, media, custom HTML, and layout. Publish the completed files through your host, retaining the backup until the live update is verified.

No upstream remote, GitHub fork relationship, or NovaNet commit ancestry is needed. Keep an unmodified copy of your installed release outside the website if you customise shared code; it makes later comparisons easier. You can keep a copied site in your own Git repository without importing NovaNet history.

## Updating An Existing Fork: Sync Fork

This section is for sites that already have a GitHub fork relationship. New sites should use **Use this template** and the copy-based process above. Existing forks keep their upstream and website layout; no migration is required by this setup change.

1. Save and commit your work. Read the changes since your website's `VERSION` in [CHANGELOG.md](CHANGELOG.md), including any HTML changes, data migrations, or feed regeneration requirements. The template annotated tag links to the matching tagged product changelog and repeats its required follow-up steps. If working locally, push your changes and bring the GitHub branch up to date first.
2. In your fork on GitHub, choose **Sync fork > Update branch**. Existing template forks use `novanet-template` as upstream; product forks use NovaNet. This adopts upstream `main`, not an individual release tag. If GitHub reports conflicts, resolve them through its pull-request workflow or work locally; preserve your personal changes.
3. Complete any required migration or regeneration before publishing. A conforming client prepares the final static files; the current optional helper comes from the matching product release and runs as `python3 /path/to/update-site.py --site-dir /path/to/my-website`. The website needs no generator during deployment. Your host or external publishing tool publishes the completed website root.
4. Preview the feed, relevant details, media, and layout. Commit any required follow-up files, then publish as usual.

Compatible renderer or style fixes may need no additional steps. A release changing generated feed behaviour requires regenerating both feeds even if `posts.json` is unchanged. A new optional setting should work through defaults until you choose to configure it.

If pushing to your hosting branch deploys immediately, use a separate update/preview branch or temporarily pause automatic deployment for releases requiring further steps. Syncing code alone does not make an incomplete migration ready to publish.

Existing forks of the product repository retain their NovaNet upstream and `site/` layout; their included helper can still run as `python3 scripts/update-site.py`. Do not change their upstream to the template or merge the two histories without a separate, deliberate migration.

## Choosing A Particular Release

For template-created or copied sites, download the desired published release and follow the copy-based process above. The following Git workflow is only for sites that already share ancestry with their upstream. Those owners can fetch and merge a tag locally instead of syncing to `main`. Configure `upstream` once if it is not already present:

```sh
git remote add upstream https://github.com/mbehan/novanet-template.git
```

Start with a clean working tree, then:

```sh
git fetch upstream --tags
git switch -c update-novanet
git merge --no-ff --no-commit v0.4.2
```

Use the release you want in place of `v0.4.2`; it must have been published and tagged in your upstream repository. Template tags begin at `v0.4.2`; older product tags are not template releases. Existing product forks use `https://github.com/mbehan/NovaNet.git` instead; verify the current remote before adding one. Resolve conflicts and complete the release's instructions before committing. Keep the merge commit when integrating the update branch so future updates retain upstream ancestry. A copied or template-created site without that history uses the copy-based update process above; it does not need to import upstream ancestry.

## HTML Compatibility

The current shell contract requires:

- One `#profile` mount for the profile, one `#posts` mount for posts, and one `#site-footer` mount for the footer.
- The shared stylesheet and renderer linked at paths that work from your page. Load the classic `script.js` after those mounts; it reads its script element's optional `data-config-path` and loads `posts.json` relative to the page.
- The config-managed head elements documented in [the client specification](CLIENT_APPLICATION_SPEC.md#92-managed-html-head), including the font and favicon markers.
- The layout classes and accessible markup shown in `site/index.html` and `demo/index.html` for the standard design. Additional custom markup is welcome.

NovaNet should preserve this contract across compatible releases. Optional example changes are labelled optional. Required changes are breaking and need migration instructions with before/after snippets, the affected elements, and advice for retaining custom HTML. Before `1.0.0` these require a minor release; after `1.0.0` they require a major release.

Owners apply required shell changes to their own HTML. Clients must not replace a customised page with the latest example when opening or saving a site. Product upgrades are separate from ordinary file editing.

## Bringing An Existing Site To NovaNet

For a site with unrelated history, copy the template release's website files (or the product release's `site/`) into a separate working folder or branch and follow the [setup guide](MANUAL_EDITING.md#setup), importing compatible config, posts, and personal assets. Starting a branch based on template history is optional if you want future upstream merges. Prepare metadata and feeds, then preview the completed site. Retain the old site history separately; replacing a deployment branch is a separate, explicit step.

## Preparing NovaNet Releases

GitHub's **Use this template** copies the default branch, and existing forks can sync `main`, so keep work for an unfinished release on development branches. Only merge the completed, validated release into product `main`, and then synchronise the tagged website to template `main`, so new sites and updating owners receive completed releases.

Before starting a new feature, agree whether it is a standalone release or part of a larger release, and which branch will hold it. Agents must prompt for that decision before making any file edits for the feature, unless the arrangement has already been explicitly agreed in the current conversation.

The default process for a release containing several changes is:

1. Create a release branch from `main`, for example `release/0.3.0`, or use the existing branch for that release. It holds the combined work until publication.
2. Develop small, related changes directly on the release branch. Use separate feature branches for substantial or independent changes, concurrent work, separate review, or features that might be postponed. Merge each completed feature into the release branch. Branch dependent features from the release branch containing their prerequisites; independent features can start from `main`.
3. Validate the combined release, including interactions between features and an update into a temporary personalised descendant fixture. Once the scope is settled, choose the version for the combined changes and align `site/VERSION`, the client specification's heading/version declaration, the configuration reference's `novaNetVersion`, the README release reference, and the changelog. Run `node scripts/check-config-reference.mjs` to check reference coverage/defaults against the renderer, stylesheet, starter and output helper; review descriptions too. Keep the reference in product docs, outside the template export. Before `1.0.0`, any new feature or contract change requires a minor release; a release containing only compatible fixes and documentation clarifications uses a patch release.
4. Merge the completed release branch into `main` and create an annotated `vX.Y.Z` tag on the resulting release commit. Keep released tags fixed.
5. [Synchronise the website template](#synchronising-the-website-template) from that tag, commit it on the template's existing history, and create its matching annotated tag. When release publication is authorised, push both repositories’ release branches and matching annotated tags. Confirm the remote branch commits, tags, and website contents before reporting the release complete; state clearly if either repository is still unpublished. GitHub release pages are optional and created only when explicitly requested. Their absence does not block a release.

Separate branches per feature are optional. For a small release developed sequentially, one development branch can serve as the release branch; no additional integration branch is required. Features intended for a later release stay outside the current release branch.

Every release states whether existing HTML needs changes, whether data needs migration, and whether generated output needs refreshing. Build a temporary personalised repository from a NovaNet release, using fictional settings, posts, media, and customised HTML while retaining NovaNet history. Validate that Sync fork's equivalent merge preserves those personal files and that the completed static site works. Also validate a copied `site/` outside any repository: prepare fictional config/posts and output, preview it in isolation, and exercise the copy-based upgrade while preserving personal files. Keep actual consumer repositories and deployments separate from product release validation.

For releases after the initial template baseline, also copy the previous template tag's website into a new temporary repository with independent history, matching **Use this template**. Personalise it with fictional root-level HTML, config, ordered posts, feeds, media, and host files, then exercise the copy-based upgrade to the proposed template release. Verify personal files and the site's own history are preserved without importing template ancestry. Apply required migrations and preview the complete website at its root. Retain a personalised descendant merge fixture for existing template forks as well. These fixtures must not use actual consumer repositories or data.

The current updater remains a temporary manual convenience until clients implement metadata/feed generation. Refresh demo output locally with `python3 scripts/update-site.py --site-dir demo` and review it before merging a release. Hosting setup and publishing belong to the chosen host or external tooling, outside the client file-editing contract.

### Synchronising The Website Template

The public destination is [mbehan/novanet-template](https://github.com/mbehan/novanet-template), normally checked out beside this repository. NovaNet remains the source of truth. The template has independent Git history with ordinary release commits; never merge product history into it, recreate its branch for each export, or rewrite published tags. Its first release is `v0.4.2`; no historical template tags are implied.

Synchronise every product release, including documentation-only patches. When website code and starter data are unchanged, only the template's `VERSION` needs to advance; commit that change and create the matching annotated tag. This keeps release notes, tags, and installed versions aligned in both repositories. Do not skip a template version just because its runtime files are unchanged.

1. Verify both repositories' remotes, branches, working trees, and remote tags. Preserve unfinished work. Fetch product releases and template `main`/tags; fast-forward the clean template checkout to its remote before exporting. Select the completed, annotated product `vX.Y.Z` tag and confirm its `site/VERSION` equals `X.Y.Z`. Export from that tag, never an unfinished working tree. For the first `v0.4.2` baseline, also confirm the tagged files match the requested current website.
2. Extract only the tag's `site/` tree into a temporary directory. For example, from the product checkout, choose an unused absolute temporary archive path and destination folder, then run:

   ```sh
   git archive --format=tar --output=/path/to/temporary/site.tar vX.Y.Z:site
   tar -xf /path/to/temporary/site.tar -C /path/to/temporary/export
   ```

3. Copy that complete exported tree into the template root. Include hidden website files and all shared assets and licence credits. Remove formerly exported paths absent from the new tree after reviewing the source release's changes. Preserve `.git/`, the template's `.gitignore`, and its existing `LICENSE`; do not use a blanket deletion against the repository root. Do not copy product docs, demos, scripts, or the product root welcome page, and do not regenerate initial personal files.
4. Review the full template diff. Verify every exported path, Git file mode, and file byte matches the tagged product `site/` tree, and that no extra tracked files exist apart from `.gitignore` and `LICENSE`. Confirm root `VERSION`, parse JSON/feeds, check local asset references, and preview the template over HTTP at the root. A metadata-only release with unchanged website code needs proportionate parity/version checks. For later releases, complete the independent template-created update fixture and existing-fork merge fixture described above before publication.
5. Commit the reviewed files on template `main`, preserving all earlier template commits, then create an annotated `vX.Y.Z` tag there. Its tag name and root `VERSION` match the product; its commit hash naturally differs. Include the source product tag and commit in the template commit/tag message. If a matching tag already exists, verify it rather than moving it; stop on any mismatch.
6. When publication is within the user's authorised scope, push each repository's intended branch and exact annotated release tag. Do not push unrelated tags or publish unfinished product work. The product `CHANGELOG.md` is the release-notes source of truth. Include `https://github.com/mbehan/NovaNet/blob/vX.Y.Z/CHANGELOG.md` in the template annotated tag message and repeat all required HTML changes, migrations, and output regeneration there. Fetch and inspect both remote branch commits and tags after publication and verify the exported website contents. These checks complete publication; GitHub release pages are optional and created only when explicitly requested. Do not require GitHub CLI installation, API credentials, or browser access just to create release pages. If only preparation was requested, leave local commits and tags ready for review and report publication as pending.

Syncing the distribution repository never authorises updating or deploying a personalised consumer site. Consumer adoption remains a separate operation.
