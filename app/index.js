const path = require('path')

// change cwd to ./app
if (process.pkg) {
  // pre-built binary lives in <plugin>/app/bin/
  process.chdir(path.resolve(path.dirname(process.execPath), '..'))
} else {
  process.chdir(__dirname)
}

require('./lib/app')
