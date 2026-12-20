// Build the static preview page (app/out) with Next.js.
import { execFileSync } from 'node:child_process'
import { rmSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const appDir = join(root, 'app')

rmSync(join(appDir, '.next'), { recursive: true, force: true })
rmSync(join(appDir, 'out'), { recursive: true, force: true })

const nextBin = join(root, 'node_modules', 'next', 'dist', 'bin', 'next')
execFileSync(process.execPath, [nextBin, 'build', appDir], { cwd: root, stdio: 'inherit' })

rmSync(join(appDir, '.next'), { recursive: true, force: true })
