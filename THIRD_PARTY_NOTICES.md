# Third-Party Notices

md-preview.nvim is licensed under the [MIT License](./LICENSE).

## Original project

md-preview.nvim is a derivative work of **markdown-preview.nvim**:

- Project: https://github.com/iamcco/markdown-preview.nvim
- Author: 年糕小豆汤 <ooiss@qq.com> ([@iamcco](https://github.com/iamcco)) and contributors
- License: MIT — `Copyright (c) 2022 年糕小豆汤 <ooiss@qq.com>`
- Based on upstream commit `a923f5fc5ba36a3b17e289dc35dc17f66d0548ee` (2023-10-17); the full upstream git history is preserved in this repository.

The original copyright notice and permission notice are retained in [LICENSE](./LICENSE), as the MIT License requires.

## Code adapted from other projects

These files were already present in the upstream project; their origin is listed here for clarity.

| File | Origin | License |
| --- | --- | --- |
| `autoload/nvim/api.vim`, `autoload/nvim/rpc.vim` | [neoclide/neovim](https://github.com/neoclide/neovim) (`@chemzqm/neovim` 6.4.0) | MIT, Copyright (c) 2015 Thiago de Arruda and contributors |
| `src/util/opener.ts` | [domenic/opener](https://github.com/domenic/opener) | WTFPL OR MIT |
| `app/pages/katex.js` | [waylonflinn/markdown-it-katex](https://github.com/waylonflinn/markdown-it-katex) | MIT |
| `app/pages/blockPlantuml.js`, `app/pages/plantuml.js` | [gmunguia/markdown-it-plantuml](https://github.com/gmunguia/markdown-it-plantuml) | MIT |
| `app/pages/chart.js` | [tylingsoft/markdown-it-chart](https://github.com/tylingsoft/markdown-it-chart) | MIT |
| `app/pages/linenumbers.js` | [digitalmoksha/markdown-it-inject-linenumbers](https://github.com/digitalmoksha/markdown-it-inject-linenumbers) | MIT |
| `app/pages/markdown-it-imsize.js` | [tatsy/markdown-it-imsize](https://github.com/tatsy/markdown-it-imsize) | MIT |

## Bundled browser assets (`app/_static`)

These files are vendored unchanged from the upstream project. Each one keeps its own license header where it has one.

| File(s) | Project | License |
| --- | --- | --- |
| `katex@*.js`, `katex@*.css`, `fonts/KaTeX_*` | [KaTeX](https://github.com/KaTeX/KaTeX) | MIT |
| `mhchem.min.js` | [KaTeX mhchem extension](https://github.com/KaTeX/KaTeX/tree/main/contrib/mhchem) (port of mhchem by Martin Hensel) | MIT / Apache-2.0 |
| `mermaid.min.js` | [mermaid](https://github.com/mermaid-js/mermaid) (includes DOMPurify, Apache-2.0 OR MPL-2.0) | MIT |
| `viz.js`, `full.render.js` | [Viz.js](https://github.com/mdaines/viz.js) 2.1.2 | MIT; includes Graphviz (EPL-1.0), Expat (MIT), zlib (zlib License) in object code form |
| `flowchart@1.13.0.min.js` | [flowchart.js](https://github.com/adrai/flowchart.js) | MIT |
| `raphael@2.3.0.min.js` | [Raphaël](https://github.com/DmitryBaranovskiy/raphael) | MIT |
| `sequence-diagram-min.js`, `sequence-diagram-min.css` | [js-sequence-diagrams](https://github.com/bramp/js-sequence-diagrams) | BSD-2-Clause |
| `fonts/danielbd.*` | "Daniel" font by Daniel Midgley, as distributed with js-sequence-diagrams | Per its author's terms (free font) |
| `snap.svg.min.js` | [Snap.svg](https://github.com/adobe-webplatform/Snap.svg) | Apache-2.0 |
| `underscore-min.js` | [Underscore.js](https://github.com/jashkenas/underscore) 1.9.1 | MIT |
| `webfont.js` | [Web Font Loader](https://github.com/typekit/webfontloader) | Apache-2.0 |
| `tweenlite.min.js` | [GSAP TweenLite](https://gsap.com) 1.17.0 | GreenSock Standard License (no-charge license) |
| `markdown.css`, `highlight.css`, `page.css` | [iamcco/markdown.css](https://github.com/iamcco/markdown.css) and the original project, by 年糕小豆汤 | Distributed as part of markdown-preview.nvim (MIT) |

## npm dependencies

Runtime and build dependencies (Next.js, React, socket.io, markdown-it and its plugins, highlight.js, Chart.js, plantuml-encoder, md-it-meta, log4js, @chemzqm/neovim, tslib, …) are installed from npm and keep their own licenses. The compiled preview page in `app/out` contains bundled code from these packages. The pre-built binaries in GitHub Releases contain Node.js (MIT, plus the licenses of its bundled dependencies) produced with [@yao-pkg/pkg](https://github.com/yao-pkg/pkg) (MIT).
