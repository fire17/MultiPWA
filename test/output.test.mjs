import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import test from 'node:test'

const dist = new URL('../dist/', import.meta.url)
const read = path => readFileSync(new URL(path, dist), 'utf8')
const apps = readdirSync(dist).filter(slug => existsSync(new URL(`${slug}/manifest.webmanifest`, dist)))

// Only the quoted attributes in our static HTML templates are needed here.
function tags(html, name) {
  return [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, 'gi'))].map(([tag]) =>
    Object.fromEntries([...tag.matchAll(/([\w-]+)=["']([^"']*)["']/g)].map(([, key, value]) => [key, value]))
  )
}

test('root leads to the hub and all 36 mini apps are siblings', () => {
  const redirect = tags(read('index.html'), 'meta').find(tag => tag['http-equiv'] === 'refresh')
  assert.match(redirect.content, /^0;\s*url=(?:\.\/)?hub\/$/i)
  assert.ok(apps.includes('hub'))
  assert.equal(apps.length, 37)
  const variants = apps.filter(slug => slug !== 'hub').map(slug => slug.split('-'))
  assert.equal(new Set(variants.map(([symbol]) => symbol)).size, 6)
  assert.equal(new Set(variants.map(([, color]) => color)).size, 6)
})

for (const base of ['https://multipwa.akeyo.io/', 'https://fire17.github.io/MultiPWA/']) {
  test(`independent installs under ${base}`, () => {
    const labels = new Set()
    for (const slug of apps) {
      const page = new URL(`${slug}/`, base)
      const head = read(`${slug}/index.html`).split('</head>')[0]
      const [html] = tags(head, 'html')
      const link = rel => tags(head, 'link').find(tag => tag.rel === rel)?.href
      const meta = name => tags(head, 'meta').find(tag => tag.name === name)?.content
      assert.equal(html.lang, 'he', slug)
      assert.equal(html.dir, 'rtl', slug)
      assert.match(head, /<title>[^<]+<\/title>/)
      assert.equal(meta('apple-mobile-web-app-capable'), 'yes', slug)
      assert.equal(new URL(link('apple-touch-icon'), page).href, page.href + 'icon-180.png')
      const manifestURL = new URL(link('manifest'), page)
      assert.equal(manifestURL.href, page.href + 'manifest.webmanifest')
      const app = JSON.parse(read(`${slug}/manifest.webmanifest`))
      assert.equal(app.display, 'standalone', slug)
      assert.ok(app.name && app.short_name && app.theme_color && app.background_color, slug)
      assert.equal(meta('apple-mobile-web-app-title'), app.short_name, slug)
      assert.equal(meta('theme-color'), app.theme_color, slug)
      assert.ok(!labels.has(app.short_name), `Duplicate label: ${app.short_name}`)
      labels.add(app.short_name)
      assert.equal(new URL(app.start_url, manifestURL).href, page.href)
      assert.equal(new URL(app.scope, manifestURL).href, page.href)
      // Manifest IDs resolve against the start URL's origin, not its directory.
      assert.equal(new URL(app.id, page.origin).href, `${page.origin}/multipwa/${slug}/`)
      for (const size of [192, 512]) {
        const icon = app.icons.find(item => item.sizes === `${size}x${size}`)
        assert.equal(icon?.type, 'image/png', slug)
        assert.equal(new URL(icon.src, manifestURL).href, page.href + `icon-${size}.png`)
      }
    }
  })
}

test('each app has distinct PNGs at the advertised dimensions', () => {
  const hashes = new Set()
  for (const slug of apps) {
    for (const size of [180, 192, 512]) {
      const path = `${slug}/icon-${size}.png`
      const png = readFileSync(new URL(path, dist))
      assert.equal(png.toString('hex', 0, 16), '89504e470d0a1a0a0000000d49484452', path)
      assert.equal(png.readUInt32BE(16), size, path)
      assert.equal(png.readUInt32BE(20), size, path)
      const hash = createHash('sha256').update(png).digest('hex')
      assert.ok(!hashes.has(hash), `Duplicate icon: ${path}`)
      hashes.add(hash)
    }
  }
})
