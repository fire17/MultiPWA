// Artwork uses a 512-unit canvas. Keep the opaque background square for iOS.
const ink = '#211e28'
const cream = '#fffbed'
const pink = '#ff7c94'
const gold = '#ffcf49'

function tile(color, drawing) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
    <rect width="512" height="512" fill="${color}"/>
    <g stroke-linecap="round" stroke-linejoin="round" fill="${ink}">${drawing}</g>
  </svg>`
}

function sticker(d, fill = cream, depth = 14, width = 14) {
  return `<g stroke="${ink}" stroke-width="${width}">
    <path d="${d}" transform="translate(6 ${depth})"/>
    <path d="${d}" fill="${fill}"/>
  </g>`
}

function twinkle(x, y, size, fill = cream) {
  return `<path transform="translate(${x} ${y}) scale(${size})" fill="${fill}" stroke="${ink}" stroke-width="8"
    d="M0-35 C5-10 9-5 29 0 C9 5 5 10 0 35 C-5 10-9 5-29 0 C-9-5-5-10 0-35Z"/>`
}

function rays(x, y, tilt) {
  return `<path d="M-19-6l-14-22 M5-12l3-28 M26-4l17-16"
    transform="translate(${x} ${y}) rotate(${tilt})" stroke="${ink}" stroke-width="11"/>`
}

const eye = '<ellipse rx="14" ry="24"/><circle cx="-3" cy="-9" r="5" fill="white"/>'
const happy = `<path d="M-17 6 Q0-26 17 6" fill="none" stroke="${ink}" stroke-width="12"/>`
const wink = `<path d="M13-15 L-12-1 L14 9" fill="none" stroke="${ink}" stroke-width="11"/>`
const smile = `<path d="M-25 17 C-18 44 18 44 25 17" fill="none" stroke="${ink}" stroke-width="12"/>`
const openMouth = '<path d="M-32 12 Q0 17 32 12 C32 70-32 70-32 12Z"/>'
const laugh = `${openMouth}
  <path d="M-20 36 Q-4 22 19 37 Q0 60-20 36" fill="${pink}"/>`
const grin = `<path d="M-36 14 Q0 22 37 11 C33 67-29 65-36 14Z" fill="white" stroke="${ink}" stroke-width="10"/>`

function face(x, y, scale, left = eye, right = eye, mouth = laugh) {
  return `<g transform="translate(${x} ${y}) scale(${scale})">
    <ellipse cx="-68" cy="21" rx="19" ry="12" fill="${pink}"/>
    <ellipse cx="68" cy="21" rx="19" ry="12" fill="${pink}"/>
    <g transform="translate(-49 -11)">${left}</g>
    <g transform="translate(49 -11)">${right}</g>
    ${mouth}
  </g>`
}

const star = `
  ${twinkle(99, 115, 0.93)}
  ${twinkle(435, 332, 0.74)}
  ${rays(375, 112, 29)}
  <g transform="rotate(-9 256 256)">
    ${sticker(`M225 93 Q256 35 287 93 L323 167 L407 180
      C452 187 454 220 426 247 L363 306 L377 385
      C385 430 356 444 322 425 L256 388 L190 425
      C156 444 127 430 135 385 L149 306 L86 247
      C58 220 60 187 105 180 L189 167Z`)}
    ${face(256, 264, 1.12)}
  </g>`

const ghost = `
  ${twinkle(420, 120, 0.9)}
  ${twinkle(72, 320, 0.66)}
  ${rays(113, 126, -38)}
  <g transform="rotate(7 256 256)">
    ${sticker(`M129 203 C129 26 384 24 384 203 L384 231
      C429 205 457 227 439 269 Q425 300 385 316
      L385 378 C385 433 353 449 320 411 Q294 380 280 410
      C261 451 219 447 202 412 Q189 385 162 411
      C121 449 98 415 114 354 Q120 330 122 303
      C63 275 43 182 88 181 Q107 180 129 203Z`)}
    ${face(248, 218, 1.09, wink, eye, openMouth)}
    <path d="M233 250 L233 264 C233 286 264 286 264 264 L264 250 Q250 241 233 250Z"
      fill="${pink}" stroke="${ink}" stroke-width="8"/>
    <path d="M248 248v12" fill="none" stroke="${ink}" stroke-width="6"/>
  </g>`

const flower = `
  ${twinkle(91, 74, 0.66)}
  ${twinkle(425, 430, 0.74)}
  <g transform="rotate(11 256 248)">
    ${sticker(`M326 128 C418 70 486 207 395 249
      C486 291 418 428 326 370 C329 472 183 472 186 370
      C94 428 26 291 117 249 C26 207 94 70 186 128
      C183 26 329 26 326 128Z`)}
    <circle cx="256" cy="249" r="100" fill="${gold}" stroke="${ink}" stroke-width="12"/>
    ${face(256, 253, 0.91, eye, eye, smile)}
  </g>`

const heart = `
  ${twinkle(423, 375, 0.94)}
  ${rays(231, 112, -6)}
  <g transform="rotate(-8 256 256)">
    ${sticker(`M256 167 C204 57 64 96 77 223
      C85 298 171 370 233 409 Q256 425 279 409
      C341 370 427 298 435 223 C448 96 308 57 256 167Z`)}
    ${face(256, 252, 1.15, happy, happy)}
    <path d="M123 209 Q123 172 157 161" stroke="${pink}" stroke-width="13" fill="none"/>
  </g>`

const bolt = `
  ${twinkle(100, 167, 0.91)}
  ${twinkle(386, 364, 0.85)}
  ${rays(379, 133, 41)}
  ${sticker(`M279 77 C304 55 340 70 328 111 L300 192 L392 192
    C424 192 435 223 408 250 L231 422 C203 448 170 427 181 393
    L206 313 L119 313 C81 313 78 278 99 258Z`)}
  <g transform="rotate(-10 256 250)">${face(253, 248, 0.99, eye, wink, grin)}</g>`

const planet = `
  ${twinkle(104, 125, 0.94)}
  ${twinkle(399, 400, 0.91)}
  ${twinkle(414, 101, 0.48)}
  <g transform="rotate(-23 256 249)">
    ${sticker(`M42 249 C42 150 470 150 470 249 C470 348 42 348 42 249Z`, pink, 10, 12)}
    ${sticker(`M103 249 A153 153 0 1 1 409 249 A153 153 0 1 1 103 249Z`)}
    ${sticker(`M104 229 C-36 292 548 292 409 229 L399 184
      C512 218 512 324 256 324 C0 324 0 218 113 184Z`, pink, 9, 12)}
    <path d="M123 290 Q143 295 164 296 M187 298 H193"
      stroke="${cream}" stroke-width="10" fill="none"/>
    ${face(256, 207, 1, eye, eye, smile)}
  </g>`

const drawings = { star, ghost, flower, heart, bolt, planet }

export function iconSvg(symbol, color) {
  if (!Object.hasOwn(drawings, symbol)) throw new Error(`Unknown symbol: ${symbol}`)
  return tile(color, drawings[symbol])
}

export function hubSvg() {
  const card = 'M154 111 H268 Q325 111 325 168 V286 Q325 343 268 343 H154 Q97 343 97 286 V168 Q97 111 154 111Z'
  return tile(gold, `
    ${twinkle(402, 116, 0.9)}
    ${twinkle(98, 391, 0.73)}
    <g transform="rotate(-18 211 227)">${sticker(card, pink, 9, 12)}</g>
    <g transform="translate(45 20)">${sticker(card, '#7488ff', 9, 12)}</g>
    <g transform="translate(92 54) rotate(15 211 227)">
      ${sticker(card, cream, 14, 12)}
      ${face(211, 223, 1.02)}
    </g>`)
}
