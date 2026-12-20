// Package app/ into standalone binaries with @yao-pkg/pkg.
//
// Usage: node scripts/build-bin.mjs [platform ...]
//   platform: linux | macos | macos-arm64 | win   (default: all)
//
// Output names match mkdp#util#get_platform() in autoload/mkdp/util.vim:
//   app/bin/markdown-preview-{linux,macos,macos-arm64,win.exe}
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const NODE = 'node24'
const TARGETS = {
  linux: `${NODE}-linux-x64`,
  macos: `${NODE}-macos-x64`,
  'macos-arm64': `${NODE}-macos-arm64`,
  win: `${NODE}-win-x64`,
}

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const appDir = join(root, 'app')

// version printed by `--version` must match package.json (used by the installer)
const { version } = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
const src = readFileSync(join(root, 'src', 'app', 'index.ts'), 'utf8')
if (!src.includes(`VERSION = '${version}'`)) {
  console.error(`src/app/index.ts VERSION does not match package.json version ${version}`)
  process.exit(1)
}

const wanted = process.argv.slice(2)
const platforms = wanted.length ? wanted : Object.keys(TARGETS)
for (const p of platforms) {
  if (!TARGETS[p]) {
    console.error(`unknown platform: ${p}`)
    process.exit(1)
  }
}

// install the runtime dependencies that get bundled into the binary
const installArgs = ['install', '--omit=dev', '--no-package-lock', '--no-audit', '--no-fund']
if (process.env.npm_execpath) {
  execFileSync(process.execPath, [process.env.npm_execpath, ...installArgs], {
    cwd: appDir,
    stdio: 'inherit',
  })
} else {
  execFileSync(`npm ${installArgs.join(' ')}`, { cwd: appDir, stdio: 'inherit', shell: true })
}

const pkgBin = join(root, 'node_modules', '@yao-pkg', 'pkg', 'lib-es5', 'bin.js')
for (const p of platforms) {
  const out = join(appDir, 'bin', `markdown-preview-${p}${p === 'win' ? '.exe' : ''}`)
  execFileSync(process.execPath, [pkgBin, '--targets', TARGETS[p], '--output', out, appDir], {
    cwd: root,
    stdio: 'inherit',
  })
}
