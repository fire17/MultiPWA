import { mkdirSync, writeFileSync, rmSync, readFileSync, copyFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { Resvg } from '@resvg/resvg-js'
import { hubSvg, iconSvg } from './art.mjs'
import { apps, characters } from './catalog.mjs'
import { hub, mini } from './src/views.mjs'

const out = 'dist'
const write = (path, contents) => writeFileSync(`${out}/${path}`, contents)
rmSync(out, { recursive: true, force: true })
mkdirSync(out)
write('index.html', `<!doctype html>
<html dir="rtl" lang="he"><head><meta charset="utf-8">
<meta http-equiv="refresh" content="0;url=./hub/">
<title>MultiPWA</title></head><body><a href="./hub/">כניסה ל־MultiPWA</a></body></html>`)

const shared = ['style.css', 'app.js', 'hebrew.woff2', 'latin.woff2']
for (const file of ['style.css', 'app.js', 'hub.js']) copyFileSync('src/' + file, 'dist/' + file)
const rubik = 'node_modules/@fontsource-variable/rubik/'
for (const lang of ['hebrew', 'latin']) {
  copyFileSync(rubik + `files/rubik-${lang}-wght-normal.woff2`, `dist/${lang}.woff2`)
}
copyFileSync(rubik + 'LICENSE', 'dist/Rubik-LICENSE.txt')
const cutouts = characters.map(([id]) => id + '.svg')
for (const [id] of characters) write(id + '.svg', iconSvg(id, 'none'))
write('apps.js', `export default ${JSON.stringify(apps.map(({ message, ...option }) => option))}`)

const worker = readFileSync('src/sw.js', 'utf8')
const sizes = [180, 192, 512]
const studio = {
  slug: 'hub', name: 'MultiPWA', hex: '#fffbf3',
  message: 'בוחרים דמות וצבע ויוצרים אפליקציות נפרדות למסך הבית באייפון.',
}
for (const app of [studio, ...apps]) {
  const { slug, name, hex, message, symbol } = app
  const isHub = slug === 'hub'
  mkdirSync(`dist/${slug}`)
  const svg = isHub ? hubSvg() : iconSvg(symbol, hex)
  for (const width of sizes) {
    const png = new Resvg(svg, { font: { loadSystemFonts: false }, fitTo: { mode: 'width', value: width } }).render().asPng()
    write(`${slug}/icon-${width}.png`, png)
  }

  // The id is origin-relative. The launcher and scope resolve relative to this manifest.
  const manifest = {
    id: `/multipwa/${slug}/`, start_url: './', scope: './',
    name, short_name: name, description: message, dir: 'rtl', lang: 'he',
    display: 'standalone', theme_color: hex, background_color: hex,
    icons: sizes.slice(1).map(n => ({
      src: `./icon-${n}.png`, sizes: `${n}x${n}`, type: 'image/png',
    })),
  }
  write(`${slug}/manifest.webmanifest`, JSON.stringify(manifest, null, 2))
  write(`${slug}/index.html`, `<!doctype html>
<html lang="he" dir="rtl" style="--paper:${hex}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${name}</title>
  <meta name="description" content="${message}">
  <meta name="theme-color" content="${hex}">
  <meta name="mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-title" content="${name}">
  <link rel="manifest" href="./manifest.webmanifest">
  <link rel="apple-touch-icon" sizes="180x180" href="./icon-180.png">
  <link rel="icon" type="image/png" href="./icon-192.png">
  <link rel="preload" as="font" href="../hebrew.woff2" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="../style.css">
  <script defer src="../app.js"></script>
  ${isHub ? '<script type="module" src="../hub.js"></script>' : ''}
</head>
<body class="${isHub ? 'hub' : 'mini'}">
  ${isHub ? hub() : mini(app)}
</body>
</html>`)

  const files = [...shared]
  if (isHub) files.push('hub.js', 'apps.js', ...cutouts)
  const urls = ['./', './manifest.webmanifest', ...sizes.map(n => `./icon-${n}.png`),
    ...files.map(file => '../' + file)]
  const hash = createHash('sha256').update(worker)
  for (const url of urls) hash.update(readFileSync(`dist/${slug}/${url === './' ? 'index.html' : url}`))
  write(`${slug}/sw.js`, `const version = '${hash.digest('hex').slice(0, 16)}'
const urls = ${JSON.stringify(urls)}
${worker}`)
}
console.log(`Built MultiPWA + ${apps.length} independent apps.`)
