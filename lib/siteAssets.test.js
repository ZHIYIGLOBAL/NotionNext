/** @jest-environment node */
import fs from 'node:fs'
import path from 'node:path'
import assets from '@/lib/site-assets.json'
import { localSiteAsset } from '@/lib/site-assets'
import { mapImgUrl } from '@/lib/db/notion/mapImage'

it('resolves published artwork from raw, proxied and encoded Notion URLs', () => {
 const id = Object.keys(assets)[0]
 const raw = `attachment:${id}:cover.png`
 for (const source of [raw, `https://www.notion.so/image/${encodeURIComponent(raw)}?id=other`, encodeURIComponent(encodeURIComponent(raw))]) {
  expect(localSiteAsset(source)).toBe(assets[id])
  expect(mapImgUrl(source, {id:'block', type:'image'}, 'block', false)).toBe(assets[id])
 }
})
it('keeps all published files present and local, without redirecting unknown images', () => {
 for (const file of Object.values(assets)) {
  expect(file).toMatch(/^\/site-assets\/[a-f0-9-]+\.png$/)
  expect(fs.statSync(path.join(process.cwd(), 'public', file)).size).toBeGreaterThan(0)
 }
 const unknown='https://example.com/image.png'
 expect(localSiteAsset(unknown)).toBe(unknown)
 expect(localSiteAsset(null)).toBeNull()
 expect(mapImgUrl('/site-assets/example.png', {id:'block'})).toBe('/site-assets/example.png')
})
