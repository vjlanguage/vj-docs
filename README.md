# VJ Language documentation

The public documentation site for VJ Language: installation, tutorials and a standard-library API reference. The site is built with [Starlight](https://starlight.astro.build/) and deployed to GitHub Pages.

## Develop

Node.js 24 or newer and npm are required.

```sh
npm ci
npm run dev
npm run build
```

The production site is available at <https://vjlanguage.github.io/vj-docs/>. English and Simplified Chinese content lives under `src/content/docs/`; runnable VJ examples live in `examples/`. The API reference describes the v1.0.0-rc.4 candidate. Its declaration import checks establish name availability and do not replace behavioral tests.

AI agents can discover every Markdown page through [llms.txt](https://vjlanguage.github.io/vj-docs/llms.txt), or retrieve the optional [complete text](https://vjlanguage.github.io/vj-docs/llms-full.txt). These files and the Markdown pages are generated from the same sources as the website during each build.

To run the tutorial examples with an extracted VJ release:

```sh
VJ_BIN=/absolute/path/to/vj bash scripts/check-examples.sh
```

VJ Language binaries and checksums are available from [GitHub Releases](https://github.com/vjlanguage/vj-language/releases).

## License

Apache-2.0; see [LICENSE](LICENSE).

Syntax simplification examples under `examples/preview/` target the qualified
v1.2.0-rc.2 development compiler. Run `VJ_BIN=/absolute/path/to/vj bash
scripts/check-preview-examples.sh` with that artifact before publishing changes
to their guide sections. The release example/API checks continue to target the
version declared in `api/index.md`.
