import apps from './apps.js'

const bySlug = new Map(apps.map(app => [app.slug, app]))
const find = selector => document.querySelector(selector)
const save = find('#save')
const tile = find('.tile')
const collection = find('#collection')
const storageKey = 'multipwa:v1:' + new URL('./', location.href).pathname
let current = bySlug.get(location.hash.slice(1)) || apps[0]
let saved = new Set()
let temporary = false

function readCollection() {
  if (temporary) return
  try {
    const slugs = JSON.parse(localStorage.getItem(storageKey))
    saved = new Set(Array.isArray(slugs) ? slugs.filter(slug => bySlug.has(slug)) : [])
  } catch {
    temporary = true
  }
}

function syncSave() {
  const active = saved.has(current.slug)
  save.setAttribute('aria-pressed', String(active))
  save.querySelector('span').textContent = active ? 'נשמר' : 'שמירה'
  save.title = active ? 'הסרה מהאוסף' : 'שמירה באוסף'
}

function showCards(selector, slugs, editable) {
  const container = find(selector + ' .cards')
  container.replaceChildren()
  for (const slug of slugs) {
    const { name, symbol, hex } = bySlug.get(slug)
    const item = find('#item').content.firstElementChild.cloneNode(true)
    item.querySelector('a').href = `../${slug}/`
    item.querySelector('span').textContent = name
    item.querySelector('img').src = `../${symbol}.svg`
    item.style.setProperty('--color', hex)
    const remove = item.querySelector('button')
    if (editable) {
      remove.setAttribute('aria-label', 'הסרה מהאוסף של ' + name)
      remove.addEventListener('click', () => {
        setSaved(slug, false)
        const next = container.querySelector('button') || save
        next.focus({ preventScroll: true })
      })
    } else {
      remove.remove()
    }
    container.append(item)
  }
}

function renderCollection() {
  collection.hidden = !saved.size
  find('#count').textContent = saved.size
  if (temporary) find('#storage').textContent = 'השמירה במכשיר חסומה. האוסף זמין רק עד לסגירת העמוד או לרענון שלו.'
  showCards('#collection', [...saved].reverse(), true)
  syncSave()
}

function setSaved(slug, include) {
  readCollection()
  if (include) saved.add(slug)
  else saved.delete(slug)
  try {
    localStorage.setItem(storageKey, JSON.stringify([...saved]))
  } catch {
    temporary = true
  }
  renderCollection()
}

function select(app, animate = true) {
  current = app
  find(`input[name="character"][value="${app.symbol}"]`).checked = true
  find(`input[name="palette"][value="${app.palette}"]`).checked = true
  tile.style.backgroundColor = app.hex
  find('#preview').src = `../${app.symbol}.svg`
  find('#caption').textContent = app.name
  find('#open').href = `../${app.slug}/`
  syncSave()
  if (animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    tile.animate([
      { transform: 'scale(.89) rotate(-5deg)' },
      { transform: 'scale(1.06) rotate(3deg)' },
      { transform: 'none' },
    ], { duration: 280, easing: 'ease-out' })
  }
}

find('.controls').addEventListener('change', () => {
  const symbol = find('[name="character"]:checked').value
  const color = find('[name="palette"]:checked').value
  select(bySlug.get(symbol + '-' + color))
})
find('#shuffle').addEventListener('click', () => {
  const others = apps.filter(app => app !== current)
  select(others[Math.floor(Math.random() * others.length)])
})
save.addEventListener('click', () => setSaved(current.slug, !saved.has(current.slug)))

const dialog = find('dialog')
find('#help').addEventListener('click', () => dialog.showModal())
find('#close').addEventListener('click', () => dialog.close())
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close()
})

function refresh() {
  readCollection()
  renderCollection()
  select(current, false)
}
window.addEventListener('pageshow', refresh)
window.addEventListener('storage', refresh)
showCards('#ideas', ['ghost-pink', 'bolt-mint', 'planet-purple', 'flower-orange'], false)
refresh()
