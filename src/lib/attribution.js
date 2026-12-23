// Campaign attribution for the lead form: utm_* values from the landing URL and the referring page.
// Captured once per browser session (sessionStorage) so they survive client-side navigation between routes.
const KEY = 'idms:attribution'
const UTM = ['utm_source', 'utm_campaign', 'utm_medium', 'utm_term']

const read = () => {
  try { return JSON.parse(sessionStorage.getItem(KEY)) || null } catch { return null }
}
const write = (v) => {
  try { sessionStorage.setItem(KEY, JSON.stringify(v)) } catch { /* storage unavailable: attribution then lasts for this page only */ }
}

function capture() {
  if (typeof window === 'undefined') return { referrer: '' }
  const params = new URLSearchParams(window.location.search)
  const fromUrl = Object.fromEntries(UTM.map((k) => [k, params.get(k) || '']))
  const hasUtm = UTM.some((k) => fromUrl[k])
  const saved = read()
  // New UTMs in the URL win; otherwise keep what this session arrived with.
  const next = hasUtm ? { ...fromUrl, referrer: document.referrer || saved?.referrer || '' } : saved || { ...fromUrl, referrer: document.referrer || '' }
  write(next)
  return next
}

const initial = capture() // runs once when the app first loads

/** utm_* values plus site_link (referring page URL; falls back to the current page when there is no referrer). */
export function getAttribution() {
  const a = { ...initial, ...(capture() || {}) }
  return {
    ...Object.fromEntries(UTM.map((k) => [k, a[k] || ''])),
    site_link: a.referrer || window.location.href,
  }
}
