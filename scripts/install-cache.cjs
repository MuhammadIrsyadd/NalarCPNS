// Optional offline bootstrap for the Windows project environment. Normally use npm install.
const fs = require('node:fs')
const path = require('node:path')
const { spawnSync } = require('node:child_process')
const npmRoot = path.join(path.dirname(process.execPath), 'node_modules', 'npm', 'node_modules')
const cache = require(path.join(npmRoot, 'cacache'))
const semver = require(path.join(npmRoot, 'semver'))
const cacheDir = path.join(process.env.LOCALAPPDATA, 'npm-cache', '_cacache')
const prefix = 'make-fetch-happen:request-cache:https://registry.npmjs.org/'
const root = process.cwd()
async function run() {
  const entries = await cache.ls(cacheDir)
  const available = new Map()
  for (const key of Object.keys(entries)) {
    if (!key.startsWith(prefix) || !key.endsWith('.tgz')) continue
    const parts = key.slice(prefix.length).split('/-/')
    if (parts.length !== 2) continue
    const name = parts[0], version = parts[1].slice(name.split('/').pop().length + 1, -4)
    if (!semver.valid(version)) continue
    if (!available.has(name)) available.set(name, new Map())
    available.get(name).set(version, key)
  }
  async function install(name, range, from = root, optional = false) {
    const versions = available.get(name)
    const version = versions && semver.maxSatisfying([...versions.keys()], range)
    if (!version) {
      if (optional) return
      throw new Error('No cached package: ' + name + '@' + range)
    }
    let location = path.join(root, 'node_modules', name)
    let manifest = path.join(location, 'package.json')
    if (fs.existsSync(manifest) && !semver.satisfies(JSON.parse(fs.readFileSync(manifest, 'utf8')).version, range)) {
      location = path.join(from, 'node_modules', name)
      manifest = path.join(location,'package.json')
    }
    if (fs.existsSync(manifest)) return
    const tarball = await cache.get(cacheDir, versions.get(version))
    fs.mkdirSync(location, { recursive: true })
    const out = spawnSync('tar.exe', ['-xf', '-', '-C', location, '--strip-components=1'], { input: tarball.data, maxBuffer: 2**24 })
    if (out.status !== 0) throw new Error('Extract failed ' + name + ': ' + out.stderr)
    const pkg = JSON.parse(fs.readFileSync(manifest, 'utf8'))
    console.log(name + '@' + pkg.version)
    for (const [dep, req] of Object.entries(pkg.dependencies || {})) await install(dep, req, location)
    for (const [dep, req] of Object.entries(pkg.optionalDependencies || {})) {
      // Keep only the applicable native packages for this platform; ignore other platform packages.
      if (dep === 'fsevents' || /(?:linux|darwin|android|freebsd|openbsd|sunos|netbsd|aix|haiku|wasm|arm64|ia32)/.test(dep)) continue
      await install(dep, req, location, true)
    }
  }
  const app = JSON.parse(fs.readFileSync(path.join(root,'package.json'),'utf8'))
  for (const [name, range] of Object.entries({...app.dependencies,...app.devDependencies})) await install(name, range)
}
run().catch(e => { console.error(e); process.exitCode = 1 })
