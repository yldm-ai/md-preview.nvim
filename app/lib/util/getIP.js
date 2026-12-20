"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getIP = getIP;
const tslib_1 = require("tslib");
const os_1 = tslib_1.__importDefault(require("os"));
function getIP() {
    const interfaces = os_1.default.networkInterfaces();
    let IP = '';
    Object.keys(interfaces).some((devName) => {
        const iface = interfaces[devName];
        for (const alias of iface) {
            if (alias.family === 'IPv4' && alias.address !== '127.0.0.1' && !alias.internal) {
                IP = alias.address;
                return true;
            }
        }
        return false;
    });
    return IP;
}
