/** @jest-environment node */
jest.unmock('next/dynamic')
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import Loadable from 'next/dist/shared/lib/loadable.shared-runtime'
import { SiteBaseLayout, SiteArticleLayout } from '@/lib/site-layouts'
jest.mock('@/themes/heo', () => ({
 LayoutBase:({children})=><main>{children}</main>,
 LayoutSlug:()=> <article><h1>Published guide</h1><table><tbody><tr><td>Visible on first response</td></tr></tbody></table></article>
}))
it('registers layouts before the Next SSR preload pass so a cold response includes the article', async () => {
 await Loadable.preloadAll()
 const html=renderToStaticMarkup(<SiteBaseLayout><SiteArticleLayout /></SiteBaseLayout>)
 expect(html).toContain('<table>')
 expect(html).toContain('Visible on first response')
 expect(html).not.toContain('loading only')
})
