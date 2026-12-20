"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/* eslint-disable @typescript-eslint/no-require-imports */
const neovim = require('@chemzqm/neovim');
const log4js = require('log4js');
const tslib = require('tslib');
const socketIO = require('socket.io');
// Modules bundled into the pre-built binary and exposed to `app/server.js`,
// which is loaded from disk at runtime (see ./load.ts).
exports.default = {
    '@chemzqm/neovim': neovim,
    log4js,
    tslib,
    'socket.io': socketIO,
};
