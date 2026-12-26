import assets from './site-assets.json'

// Match only known uploaded artwork. Unknown/new Notion images retain their normal path.
export function localSiteAsset(source) {
  if (typeof source !== 'string') return source
  let decoded = source
  for (let i = 0; i < 3; i++) {
    try { const next = decodeURIComponent(decoded); if (next === decoded) break; decoded = next } catch (_) { break }
  }
  const ids = decoded.match(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/gi) || []
  for (const id of ids) { if (assets[id.toLowerCase()]) return assets[id.toLowerCase()] }
  return source
}
