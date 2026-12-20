import load from './load'

// Keep in sync with "version" in the root package.json
// (checked by scripts/build-bin.mjs).
export const VERSION = '0.1.0'

const PATH = '--path'
const VERSION_FLAG = '--version'

const { argv = [] }: { argv: string[] } = process

const param = argv[2]

if (param === PATH) {
  load(argv[3]).run()
} else if (param === VERSION_FLAG) {
  console.log(VERSION)
}
