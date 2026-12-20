<h1 align="center"> ✨ md-preview.nvim ✨ </h1>

<p align="center">Markdown Preview for (Neo)vim — a modernized continuation of <a href="https://github.com/iamcco/markdown-preview.nvim">iamcco/markdown-preview.nvim</a></p>

> [!IMPORTANT]
> **Tribute to the original project.**
>
> md-preview.nvim is a derivative work of
> [**iamcco/markdown-preview.nvim**](https://github.com/iamcco/markdown-preview.nvim),
> created by **年糕小豆汤 ([@iamcco](https://github.com/iamcco))** and its contributors.
> The design, features, configuration and the vast majority of the code come from that project,
> and all credit for them belongs to the original author and contributors.
> We are deeply grateful for their work.
>
> This repository starts from the upstream commit
> [`a923f5f`](https://github.com/iamcco/markdown-preview.nvim/commit/a923f5fc5ba36a3b17e289dc35dc17f66d0548ee)
> (2023-10-17) with the full upstream history preserved. Our changes are limited to updating the
> toolchain and dependencies to their latest versions, plus small fixes needed along the way.
> It is distributed under the same [MIT License](./LICENSE), with the original copyright notice kept intact.
> See [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md) for bundled third-party software.
>
> This project is not affiliated with or endorsed by the original author. If you only need the
> original plugin, please use and support [the upstream repository](https://github.com/iamcco/markdown-preview.nvim).

### What changed compared to upstream

- Node.js >= 20.9 (pre-built binaries ship Node.js 24, built with [@yao-pkg/pkg](https://github.com/yao-pkg/pkg), the maintained fork of the deprecated `pkg`)
- Next.js 7 → 16 (static export), React 16 → 19
- socket.io 2 → 4, @chemzqm/neovim 5 → 6 (its Vim-side `autoload/nvim/*.vim` updated accordingly; **Vim now requires 9.0+**)
- markdown-it 12 → 15 and all markdown-it plugins updated, highlight.js 10 → 11
- Chart.js 2 → 4 — **note:** `chart` code blocks use the [Chart.js 4 config format](https://www.chartjs.org/docs/latest/migration/v3-migration.html) (e.g. `scales.x` instead of `scales.xAxes`)
- TypeScript 4 → 6, TSLint (deprecated) → ESLint 10 + Prettier 3, yarn → npm
- Release binaries are built by GitHub Actions
- Shorter commands: `:MdPreview`, `:MdPreviewStop`, `:MdPreviewToggle` (and `<Plug>MdPreview*`); the upstream `:MarkdownPreview*` commands are kept as aliases, and Vim functions and `g:mkdp_*` options are **unchanged**, so existing configurations keep working
### Introduction

> It works on Neovim and Vim >= 9.0 (Vim 9 is required by @chemzqm/neovim 6; upstream supported Vim >= 8.1), and needs Node.js >= 20.9 unless the pre-built binary is used

Preview Markdown in your modern browser with synchronised scrolling and flexible configuration.

Main features:

- Cross platform (MacOS/Linux/Windows)
- Synchronised scrolling
- Fast asynchronous updates
- [KaTeX](https://github.com/Khan/KaTeX) for typesetting of math
- [PlantUML](https://github.com/plantuml/plantuml)
- [Mermaid](https://github.com/knsv/mermaid)
- [Chart.js](https://github.com/chartjs/Chart.js)
- [js-sequence-diagrams](https://github.com/bramp/js-sequence-diagrams)
- [Flowchart](https://github.com/adrai/flowchart.js)
- [dot](https://github.com/mdaines/viz.js)
- [Table of contents](https://github.com/nagaozen/markdown-it-toc-done-right)
- Emojis
- Task lists
- Local images
- Flexible configuration

**Note** the plugin `mathjax-support-for-mkdp` is not needed for typesetting math.

![animation of Markdown Preview with its own README.md](https://user-images.githubusercontent.com/5492542/47603494-28e90000-da1f-11e8-9079-30646e551e7a.gif)


### Installation & Usage

Install with [lazy.nvim](https://github.com/folke/lazy.nvim):

```lua
-- use the pre-built binary (no node.js needed)
{
  "yldm-ai/md-preview.nvim",
  cmd = { "MdPreviewToggle", "MdPreview", "MdPreviewStop" },
  ft = { "markdown" },
  build = function() vim.fn["mkdp#util#install"]() end,
}

-- or use node.js (>= 20.9)
{
  "yldm-ai/md-preview.nvim",
  cmd = { "MdPreviewToggle", "MdPreview", "MdPreviewStop" },
  build = "cd app && npm install --omit=dev",
  init = function()
    vim.g.mkdp_filetypes = { "markdown" }
  end,
  ft = { "markdown" },
}
```

Install with [vim-plug](https://github.com/junegunn/vim-plug):

```vim
" use pre build, add 'vim-plug' to the filetype list so vim-plug can update this plugin
Plug 'yldm-ai/md-preview.nvim', { 'do': { -> mkdp#util#install() }, 'for': ['markdown', 'vim-plug']}

" If you have nodejs
Plug 'yldm-ai/md-preview.nvim', { 'do': 'cd app && npm install --omit=dev' }
```

Or install with [dein](https://github.com/Shougo/dein.vim):

```vim
call dein#add('yldm-ai/md-preview.nvim', {'on_ft': ['markdown', 'pandoc.markdown', 'rmd'],
					\ 'build': 'sh -c "cd app && npm install --omit=dev"' })
```

Or with [minpac](https://github.com/k-takata/minpac):

```vim
call minpac#add('yldm-ai/md-preview.nvim', {'do': 'packloadall! | call mkdp#util#install()'})
```

Or by hand:

```sh
git clone https://github.com/yldm-ai/md-preview.nvim.git ~/.local/share/nvim/site/pack/md-preview/start/md-preview.nvim
cd ~/.local/share/nvim/site/pack/md-preview/start/md-preview.nvim/app
npm install --omit=dev
```

The preview page (`app/out`) and the compiled server (`app/lib`) are committed, so only the runtime
dependencies need to be installed. Run `:checkhealth mkdp` to check the setup.

### Development

```sh
npm install           # install toolchain
npm run lint          # eslint
npm run build-lib     # src/ -> app/lib (TypeScript)
npm run build-app     # app/pages -> app/out (Next.js static export)
npm run build-bin     # app/ -> app/bin/markdown-preview-* (pkg), e.g. `npm run build-bin -- win`
```

Releases are created by pushing a `v<version>` tag matching `package.json` (and `VERSION` in `src/app/index.ts`).
### MdPreview Config:

```vim
" set to 1, nvim will open the preview window after entering the Markdown buffer
" default: 0
let g:mkdp_auto_start = 0

" set to 1, the nvim will auto close current preview window when changing
" from Markdown buffer to another buffer
" default: 1
let g:mkdp_auto_close = 1

" set to 1, Vim will refresh Markdown when saving the buffer or
" when leaving insert mode. Default 0 is auto-refresh Markdown as you edit or
" move the cursor
" default: 0
let g:mkdp_refresh_slow = 0

" set to 1, the MdPreview command can be used for all files,
" by default it can be use in Markdown files only
" default: 0
let g:mkdp_command_for_global = 0

" set to 1, the preview server is available to others in your network.
" By default, the server listens on localhost (127.0.0.1)
" default: 0
let g:mkdp_open_to_the_world = 0

" use custom IP to open preview page.
" Useful when you work in remote Vim and preview on local browser.
" For more details see: https://github.com/iamcco/markdown-preview.nvim/pull/9
" default empty
let g:mkdp_open_ip = ''

" specify browser to open preview page
" for path with space
" valid: `/path/with\ space/xxx`
" invalid: `/path/with\\ space/xxx`
" default: ''
let g:mkdp_browser = ''

" set to 1, echo preview page URL in command line when opening preview page
" default is 0
let g:mkdp_echo_preview_url = 0

" a custom Vim function name to open preview page
" this function will receive URL as param
" default is empty
let g:mkdp_browserfunc = ''

" options for Markdown rendering
" mkit: markdown-it options for rendering
" katex: KaTeX options for math
" uml: markdown-it-plantuml options
" maid: mermaid options
" disable_sync_scroll: whether to disable sync scroll, default 0
" sync_scroll_type: 'middle', 'top' or 'relative', default value is 'middle'
"   middle: means the cursor position is always at the middle of the preview page
"   top: means the Vim top viewport always shows up at the top of the preview page
"   relative: means the cursor position is always at relative positon of the preview page
" hide_yaml_meta: whether to hide YAML metadata, default is 1
" sequence_diagrams: js-sequence-diagrams options
" content_editable: if enable content editable for preview page, default: v:false
" disable_filename: if disable filename header for preview page, default: 0
let g:mkdp_preview_options = {
    \ 'mkit': {},
    \ 'katex': {},
    \ 'uml': {},
    \ 'maid': {},
    \ 'disable_sync_scroll': 0,
    \ 'sync_scroll_type': 'middle',
    \ 'hide_yaml_meta': 1,
    \ 'sequence_diagrams': {},
    \ 'flowchart_diagrams': {},
    \ 'content_editable': v:false,
    \ 'disable_filename': 0,
    \ 'toc': {}
    \ }

" use a custom Markdown style. Must be an absolute path
" like '/Users/username/markdown.css' or expand('~/markdown.css')
let g:mkdp_markdown_css = ''

" use a custom highlight style. Must be an absolute path
" like '/Users/username/highlight.css' or expand('~/highlight.css')
let g:mkdp_highlight_css = ''

" use a custom port to start server or empty for random
let g:mkdp_port = ''

" preview page title
" ${name} will be replace with the file name
let g:mkdp_page_title = '「${name}」'

" use a custom location for images
let g:mkdp_images_path = /home/user/.markdown_images

" recognized filetypes
" these filetypes will have MdPreview... commands
let g:mkdp_filetypes = ['markdown']

" set default theme (dark or light)
" By default the theme is defined according to the preferences of the system
let g:mkdp_theme = 'dark'

" combine preview window
" default: 0
" if enable it will reuse previous opened preview window when you preview markdown file.
" ensure to set let g:mkdp_auto_close = 0 if you have enable this option
let g:mkdp_combine_preview = 0

" auto refetch combine preview contents when change markdown buffer
" only when g:mkdp_combine_preview is 1
let g:mkdp_combine_preview_auto_refresh = 1
```

Mappings:

```vim
" normal/insert
<Plug>MdPreview
<Plug>MdPreviewStop
<Plug>MdPreviewToggle

" example
nmap <C-s> <Plug>MdPreview
nmap <M-s> <Plug>MdPreviewStop
nmap <C-p> <Plug>MdPreviewToggle
```

Commands:

```vim
" Start the preview
:MdPreview

" Stop the preview
:MdPreviewStop

" Toggle the preview
:MdPreviewToggle
```

The upstream names (`:MarkdownPreview`, `:MarkdownPreviewStop`, `:MarkdownPreviewToggle` and the
matching `<Plug>MarkdownPreview*` mappings) still work as aliases, so configurations written for
markdown-preview.nvim keep working.

### Custom Examples

**Table of contents**

> one of

    ${toc}
    [[toc]]
    [toc]
    [[_toc_]]

**Image Size:**

``` markdown
![image](https://user-images.githubusercontent.com/5492542/47603494-28e90000-da1f-11e8-9079-30646e551e7a.gif =400x200)
```

**PlantUML:**

    @startuml
    Bob -> Alice : hello
    @enduml

Or

    ``` plantuml
    Bob -> Alice : hello
    ```

**KaTeX:**

    $\sqrt{3x-1}+(1+x)^2$

    $$\begin{array}{c}

    \nabla \times \vec{\mathbf{B}} -\, \frac1c\, \frac{\partial\vec{\mathbf{E}}}{\partial t} &
    = \frac{4\pi}{c}\vec{\mathbf{j}}    \nabla \cdot \vec{\mathbf{E}} & = 4 \pi \rho \\

    \nabla \times \vec{\mathbf{E}}\, +\, \frac1c\, \frac{\partial\vec{\mathbf{B}}}{\partial t} & = \vec{\mathbf{0}} \\

    \nabla \cdot \vec{\mathbf{B}} & = 0

    \end{array}$$

**mermaid:**

    ``` mermaid
    gantt
        dateFormat DD-MM-YYY
        axisFormat %m/%y

        title Example
        section example section
        activity :active, 01-02-2019, 03-08-2019
    ```

**js-sequence-diagrams:**

    ``` sequence-diagrams
    Andrew->China: Says
    Note right of China: China thinks\nabout it
    China-->Andrew: How are you?
    Andrew->>China: I am good thanks!
    ```
**Flowchart:**

    ``` flowchart
    st=>start: Start|past:>http://www.google.com[blank]
    e=>end: End|future:>http://www.google.com
    op1=>operation: My Operation|past
    op2=>operation: Stuff|current
    sub1=>subroutine: My Subroutine|invalid
    cond=>condition: Yes
    or No?|approved:>http://www.google.com
    c2=>condition: Good idea|rejected
    io=>inputoutput: catch something...|future

    st->op1(right)->cond
    cond(yes, right)->c2
    cond(no)->sub1(left)->op1
    c2(yes)->io->e
    c2(no)->op2->e
    ```

**dot:**

    ``` dot
    digraph G {

      subgraph cluster_0 {
        style=filled;
        color=lightgrey;
        node [style=filled,color=white];
        a0 -> a1 -> a2 -> a3;
        label = "process #1";
      }

      subgraph cluster_1 {
        node [style=filled];
        b0 -> b1 -> b2 -> b3;
        label = "process #2";
        color=blue
      }
      start -> a0;
      start -> b0;
      a1 -> b3;
      b2 -> a3;
      a3 -> a0;
      a3 -> end;
      b3 -> end;

      start [shape=Mdiamond];
      end [shape=Msquare];
    }
    ```

**chart:**

    ``` chart
    {
      "type": "pie",
      "data": {
        "labels": [
          "Red",
          "Blue",
          "Yellow"
        ],
        "datasets": [
          {
            "data": [
              300,
              50,
              100
            ],
            "backgroundColor": [
              "#FF6384",
              "#36A2EB",
              "#FFCE56"
            ],
            "hoverBackgroundColor": [
              "#FF6384",
              "#36A2EB",
              "#FFCE56"
            ]
          }
        ]
      },
      "options": {}
    }
    ```

### FAQ

#### *Why is the synchronised scrolling lagging?*

Set `updatetime` to a small number, for instance: `set updatetime=100`

*WSL 2 issue*: Can not open browser when using WSL 2 with terminal Vim.

> if you are using Ubuntu you can install xdg-utils using `sudo apt-get install -y xdg-utils`
> checkout upstream [issue 199](https://github.com/iamcco/markdown-preview.nvim/issues/199) for more detail.

#### *How can I change the dark/light theme?*

The default theme is based on your system preferences.
There is a button hidden in the header to change the theme. Place your mouse over the header to reveal it.

#### *How can I pass CLI options to the browser, like opening in a new window?*

Answer: Add the following to your Neovim init script:

*Linux*
```vimscript
  function OpenMarkdownPreview (url)
    execute "silent ! firefox --new-window " . a:url
  endfunction
  let g:mkdp_browserfunc = 'OpenMarkdownPreview'
```
Replace `firefox` with `chrome` if you prefer. Both browsers recognize the `--new-window` option.

*macOS*
```vimscript
  function OpenMarkdownPreview (url)
    execute "silent ! open -a Firefox -n --args --new-window " . a:url
  endfunction
  let g:mkdp_browserfunc = 'OpenMarkdownPreview'
```
Replace `Firefox` with `Google\ Chrome` or `Brave\ Browser` if you prefer. They all recognize the `--new-window` option.

### About Vim Support

Vim support is powered by [@chemzqm/neovim](https://github.com/neoclide/neovim)

### Credits & References

- [markdown-preview.nvim](https://github.com/iamcco/markdown-preview.nvim) by [@iamcco](https://github.com/iamcco) — the original project this one is based on

- [coc.nvim](https://github.com/neoclide/coc.nvim)
- [@chemzqm/neovim](https://github.com/neoclide/neovim)
- [chart.js](https://github.com/chartjs/Chart.js)
- [highlight](https://github.com/highlightjs/highlight.js)
- [neovim/node-client](https://github.com/neovim/node-client)
- [next.js](https://github.com/vercel/next.js)
- [markdown.css](https://github.com/iamcco/markdown.css)
- [markdown-it](https://github.com/markdown-it/markdown-it)
- [markdown-it-katex](https://github.com/waylonflinn/markdown-it-katex)
- [markdown-it-plantuml](https://github.com/gmunguia/markdown-it-plantuml)
- [markdown-it-chart](https://github.com/tylingsoft/markdown-it-chart)
- [mermaid](https://github.com/knsv/mermaid)
- [opener](https://github.com/domenic/opener)
- [sequence-diagrams](https://github.com/bramp/js-sequence-diagrams)
- [socket.io](https://github.com/socketio/socket.io)

### Support the original author ☕️

The following donation links belong to the original author of markdown-preview.nvim, [@iamcco](https://github.com/iamcco).

![btc](https://img.shields.io/keybase/btc/iamcco.svg?style=popout-square)

![WeChat and AliPay](https://user-images.githubusercontent.com/5492542/42771079-962216b0-8958-11e8-81c0-520363ce1059.png)
