"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VERSION = void 0;
const tslib_1 = require("tslib");
const load_1 = tslib_1.__importDefault(require("./load"));
// Keep in sync with "version" in the root package.json
// (checked by scripts/build-bin.mjs).
exports.VERSION = '0.1.0';
const PATH = '--path';
const VERSION_FLAG = '--version';
const { argv = [] } = process;
const param = argv[2];
if (param === PATH) {
    (0, load_1.default)(argv[3]).run();
}
else if (param === VERSION_FLAG) {
    console.log(exports.VERSION);
}
