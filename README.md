# NovaNet

**Want to create a website and start posting? Head to [novanet-template](https://github.com/mbehan/novanet-template).** Its README covers getting started, the app, example websites, and hosting options. Choose **Use this template → Create a new repository** there to start your own site.

This repository is for **development of the NovaNet website product**. It contains the shared website implementation, demos, client requirements, documentation, and development tools.

NovaNet is a configurable static website for publishing a personal post feed. The implementation uses plain HTML, CSS, JavaScript, and JSON, with no application server, database, package installation, or required build step.

## Working on NovaNet

Fork or clone this repository to work on the shared implementation. From the repository root, serve it over HTTP so the browser can load its JSON files:

```sh
python3 -m http.server 8000
```

Open these local pages:

- [Default demo](http://localhost:8000/demo/index.html) and [alternate demo](http://localhost:8000/demo/alternate.html): two configurations using the same renderer and posts.
- [Starter website](http://localhost:8000/site/): the deployable website with an empty feed.
- [Repository welcome page](http://localhost:8000/): links to the starter, demos, and guidance.

Use the demos or temporary website copies to try changes. The starter's personal files stay fixed between releases unless a migration explicitly requires a change. See [AGENTS.md](AGENTS.md) for development conventions, file ownership, validation, and release preparation.

## Repository layout

| Path | Purpose |
| --- | --- |
| [site/](site/) | Complete deployable website; shared renderer, styles, and starter files |
| [demo/](demo/) | Sample content and alternate designs using the shared implementation |
| [docs/](docs/) | Format contracts, configuration documentation, and design decisions |
| [scripts/](scripts/) | Development checks and the optional metadata/feed preparation helper |
| [CLIENT_APPLICATION_SPEC.md](CLIENT_APPLICATION_SPEC.md) | Requirements for compatible clients and website file editing |
| [MANUAL_EDITING.md](MANUAL_EDITING.md) | Detailed file editing, preview, and helper instructions |
| [UPDATING.md](UPDATING.md) | Update contracts and product/template release procedures |
| [CHANGELOG.md](CHANGELOG.md) | Release notes and required migrations |

Only `site/` is the deployable website. The template distributes its released contents at the repository root; product documentation, demos, and scripts stay here.

## Building compatible clients and websites

The [client specification](CLIENT_APPLICATION_SPEC.md) defines the contracts for posts, configuration, media, the website shell, managed metadata, and prepared feeds. Clients prepare complete static output ready for publication; authentication and hosting integrations are outside that contract.

For implementation details, consult:

- [Configuration reference](docs/configuration-reference.md), with versioned settings, defaults, and automatic relationships.
- [Theme colours](docs/theme-colours.md), [text sizes](docs/text-sizes.md), [rounded corners and shadows](docs/corners-and-shadows.md), and [labels and wording](docs/labels.md).
- [Pages](docs/pages.md), for standalone content outside the feed.
- [Prepared post data](docs/prepared-post-data.md), for optional chunked output alongside canonical posts.
- [Post Markdown](CLIENT_APPLICATION_SPEC.md#41-paragraphs-and-quotes), including the inline grammar and flat headings and lists.

Use the documentation at the release tag matching a website's `VERSION` when implementing compatibility with that release.

## Releases

The current release is **1.0.0**, tagged as `v1.0.0`. [site/VERSION](site/VERSION), the client specification, and configuration reference identify the version in this checkout. The template receives matching release tags.

Before `1.0.0`, patches cover compatible fixes and documentation changes; minor releases add features and may change contracts. After `1.0.0`, breaking contracts require a major release. [CHANGELOG.md](CHANGELOG.md) records migration requirements, and published tags remain fixed.

Follow [Preparing NovaNet Releases](UPDATING.md#preparing-novanet-releases) for validation, version alignment, and template synchronisation. Consumer websites adopt completed releases independently, following the [update guide](UPDATING.md).

## Licence and credits

NovaNet is licensed under the [MIT Licence](LICENSE).

The local emoji artwork and default globe favicons come from [OpenMoji](https://openmoji.org/), licensed under CC BY-SA 4.0.
