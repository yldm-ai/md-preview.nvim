const path = require('path')

/** @type {import('next').NextConfig} */
module.exports = {
  output: 'export',
  pageExtensions: ['jsx'],
  // the preview page is served by app/server.js, not by Next.js
  images: { unoptimized: true },
  turbopack: {
    root: path.join(__dirname, '..')
  },
  outputFileTracingRoot: path.join(__dirname, '..')
}
