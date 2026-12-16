const mode = matchMedia('(display-mode: standalone)')
function updateMode() {
  document.documentElement.classList.toggle('standalone', mode.matches || navigator.standalone === true)
}
updateMode()
mode.addEventListener('change', updateMode)
window.addEventListener('pageshow', updateMode)

const copy = document.querySelector('.copy')
const statusText = copy.querySelector('span')
let reset
copy.addEventListener('click', async () => {
  const url = new URL('./', location.href).href
  clearTimeout(reset)
  try {
    await navigator.clipboard.writeText(url)
    statusText.textContent = 'הקישור הועתק'
    reset = setTimeout(() => { statusText.textContent = 'העתקת קישור' }, 2500)
  } catch {
    const manual = document.querySelector('#manual')
    manual.value = url
    manual.hidden = false
    manual.focus()
    manual.select()
  }
})

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {
    // Launch and installation still work online if caching is unavailable.
  })
}
