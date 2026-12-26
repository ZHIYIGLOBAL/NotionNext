import dynamic from 'next/dynamic'

// Literal imports registered at module scope allow Next to preload the fixed
// theme before SSR. Creating a dynamic component during render misses that pass.
export const SiteBaseLayout = dynamic(
  () => import('@/themes/heo').then(module => module.LayoutBase),
  { ssr: true }
)
export const SiteArticleLayout = dynamic(
  () => import('@/themes/heo').then(module => module.LayoutSlug),
  { ssr: true }
)
