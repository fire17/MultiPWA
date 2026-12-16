// Compare the public files with the tested local build, including status, TLS and MIME.
import assert from 'node:assert/strict'
import { readFile, readdir } from 'node:fs/promises'
import { relative, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const base = 'https://multipwa.akeyo.io/'
const dist = fileURLToPath(new URL('../dist/', import.meta.url))
const files = []
for (const entry of await readdir(dist, { recursive: true, withFileTypes: true })) {
  if (entry.isFile()) files.push(relative(dist, join(entry.parentPath, entry.name)))
}
const types = {
  html: 'text/html', js: 'javascript', webmanifest: 'json', svg: 'image/svg+xml',
  png: 'image/png', css: 'text/css', woff2: 'font/woff2',
}

async function verify(path) {
  const url = new URL(path.replace(/index\.html$/, ''), base)
  const response = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(20000) })
  assert.equal(response.status, 200, url.href)
  const mime = types[path.split('.').pop()]
  if (mime) assert.ok(response.headers.get('content-type')?.includes(mime), path + ' MIME')
  const expected = await readFile(join(dist, path))
  assert.ok(expected.equals(Buffer.from(await response.arrayBuffer())), path + ' differs from build')
}

const count = files.length
assert.ok(count > 0)
await Promise.all(Array.from({ length: 6 }, async () => {
  while (files.length) await verify(files.pop())
}))
console.log(`Verified ${count} deployed files at ${base}`)
