import { apps, characters, colors } from '../catalog.mjs'

const glyphs = {
  help: '<circle cx="12" cy="12" r="9.5"/><path d="M9 9a3 3 0 1 1 5 2.25c-1 .8-2 1.1-2 2.45m0 3.15v.05"/>',
  open: '<path d="M20 12H4m7-7-7 7 7 7"/>',
  back: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
  go: '<path d="M18 18 6 6m0 12V6h12"/>',
  save: '<path d="M5.5 20V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v15.5l-6.5-4-6.5 4z"/>',
  dice: '<g transform="rotate(-15 12 12)"><rect x="3" y="3" width="18" height="18" rx="4"/><path stroke-width="3.2" d="M8 8h.01M16 16h.01M12 12h.01M16 8h.01M8 16h.01"/></g>',
  check: '<path d="m4.5 12.2 5 5 10-11" stroke-width="3"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  share: '<path d="M8 9H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V10a1 1 0 0 0-1-1h-3m-4 5V2M8 6l4-4 4 4"/>',
  plus: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M7 12h10m-5-5v10"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="3"/><path d="M15.5 5V4a1 1 0 0 0-1-1H6a3 3 0 0 0-3 3v8.5a1 1 0 0 0 1 1h1"/>',
}
function glyph(key) {
  return `<svg class="glyph" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${glyphs[key]}</svg>`
}

function instructions() {
  return `<ol class="steps">
    <li>${glyph('share')}<span>בתפריט הדפדפן מקישים על <b>שיתוף</b>.</span></li>
    <li>${glyph('plus')}<span>גוללים ובוחרים <b>הוספה למסך הבית</b>.</span></li>
    <li>${glyph('check')}<span>מפעילים <b>פתיחה ביישום רשת</b> (אם האפשרות מופיעה) ומקישים על <b>הוסף</b>.</span></li>
  </ol>
  <div class="fallback">
    <p>האפשרות חסרה? בודקים ב״עריכת פעולות״ בתחתית הרשימה או מעתיקים את הקישור ל‑Safari.</p>
    <button class="copy">${glyph('copy')}<span aria-live="polite">העתקת קישור</span></button>
    <input id="manual" aria-label="קישור להעתקה" readonly dir="ltr" hidden>
  </div>`
}

const doodles = `<svg aria-hidden="true" class="doodles" viewBox="0 0 440 370" fill="none"
    stroke="#211e28" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.6">
  <path d="M87 136q8-23 24-32m-10 43 19-13m-43-9 6-21"/>
  <path d="M353 82q4 23 21 27-19 4-25 23-1-20-23-28 23-2 27-22Z" fill="#ff94bc"/>
  <path d="M96 226q0 21 20 28-22 2-29 23-2-22-19-29 19-1 28-22Z" fill="#fff"/>
  <path d="M66 195q1 11 12 15-12 2-15 12-1-11-11-15 12-2 14-12Z" fill="#ba99ff" stroke-width="2.8"/>
  <path d="M323 272c16 23 61 7 47-12-11-15-35 7-10 29 17 15 39 12 67 2" />
</svg>`

function choices(group, items) {
  return `<div class="options ${group}">${items.map(([id, value, label], i) => {
    const symbol = group === 'character'
    const name = symbol ? value : label
    return `<label title="${name}">
      <input type="radio" name="${group}" value="${id}" aria-label="${name}" ${i === 0 ? 'checked' : ''}>
      ${symbol
        ? `<span><img src="../${id}.svg" alt=""></span>`
        : `<span style="background:${value}">${glyph('check')}</span>`}
    </label>`
  }).join('')}</div>`
}

export function hub() {
  const first = apps[0]
  return `<header class="mast">
    <div class="brand" dir="ltr"><img src="./icon-180.png" width="40" height="40" alt="">MultiPWA</div>
    <span class="mode installed">${glyph('check')}אפליקציה עצמאית</span>
    <button id="help" aria-haspopup="dialog">${glyph('help')}איך מתקינים?</button>
  </header>
  <main class="studio">
    <div class="intro">
      <h1>יוצרים <span>אייקון<svg aria-hidden="true" viewBox="0 0 160 20" preserveAspectRatio="none"><path fill="#ffcf49" d="M3 9Q67-1 155 4l-5 9Q70 10 4 19Z"/></svg></span></h1>
      <p>כל שילוב הופך לאפליקציה נפרדת במסך הבית.</p>
    </div>
    <section class="stage" aria-label="תצוגה מקדימה">
      ${doodles}
      <div class="sample">
        <div class="tile" style="background-color:${first.hex}"><img id="preview" src="../${first.symbol}.svg" alt=""></div>
        <strong id="caption" aria-live="polite">${first.name}</strong>
      </div>
      <button id="shuffle" title="שילוב אקראי" aria-label="שילוב אקראי">${glyph('dice')}<span>הפתעה</span></button>
    </section>
    <div class="controls">
      <fieldset><legend>דמות</legend>${choices('character', characters)}</fieldset>
      <fieldset><legend>צבע רקע</legend>${choices('palette', colors)}</fieldset>
      <div class="actions">
        <a class="primary" id="open" href="../${first.slug}/">פתיחת האפליקציה ${glyph('open')}</a>
        <button id="save" aria-pressed="false">${glyph('save')}<span>שמירה</span></button>
      </div>
    </div>
  </main>
  <section id="collection" class="shelf" hidden>
    <h2>האוסף שלי <span id="count"></span></h2>
    <div class="cards"></div>
    <p id="storage">האוסף נשמר רק בדפדפן או באפליקציה שבהם יצרת אותו.</p>
  </section>
  <section id="ideas" class="shelf">
    <h2>עוד שילובים</h2>
    <div class="cards"></div>
  </section>
  <template id="item">
    <div class="item">
      <a><img alt="" width="52" height="52"><span></span>${glyph('go')}</a>
      <button aria-label="הסרה מהאוסף">${glyph('close')}</button>
    </div>
  </template>
  <dialog aria-labelledby="guide-title">
    <div class="sheet">
      <button id="close" aria-label="סגירה" autofocus>${glyph('close')}</button>
      <h2 id="guide-title">התקנה באייפון</h2>
      <p class="browser">להוספת <bdi>MultiPWA</bdi> למסך הבית, מבצעים את השלבים כאן. להתקנת אייקון בנפרד, בוחרים קודם ״פתיחת האפליקציה״ וחוזרים עליהם בעמוד שלה.</p>
      <p class="installed">בוחרים דמות וצבע ומקישים על ״פתיחת האפליקציה״. בחלון שייפתח מבצעים את השלבים הבאים. כדי לחזור לאוסף, סוגרים את החלון.</p>
      ${instructions()}
    </div>
  </dialog>`
}

export function mini({ slug, name, message }) {
  return `<header class="mini-head">
    <a href="../hub/#${slug}">${glyph('back')}חזרה ל־<bdi>MultiPWA</bdi></a>
    <span class="mode browser">תצוגה בדפדפן</span>
    <span class="mode installed">${glyph('check')}אפליקציה עצמאית</span>
  </header>
  <main class="mini-content">
    <div class="greeting">
      <div class="art">${doodles}<img class="tile" width="200" height="200" src="./icon-512.png" alt="${name}"></div>
      <h1>${name}</h1>
      <p>${message}</p>
    </div>
    <section class="sheet browser">
      <h2>הוספה למסך הבית באייפון</h2>
      ${instructions()}
    </section>
  </main>`
}
