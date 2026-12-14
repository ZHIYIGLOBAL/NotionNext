import { HashTag } from '@/components/HeroIcons'
import LazyImage from '@/components/LazyImage'
import NotionIcon from '@/components/NotionIcon'
import WordCount from '@/components/WordCount'
import { siteConfig } from '@/lib/config'
import { formatDateFmt } from '@/lib/utils/formatDate'
import SmartLink from '@/components/SmartLink'
import { useGlobal } from '@/lib/global'

/**
 * 文章页头
 * @param {*} param0
 * @returns
 */
export default function PostHeader({ post, siteInfo, isDarkMode, lock }) {
  const { isDarkMode: globalDark } = useGlobal()
  if (!post) {
    return <></>
  }
  // 文章头图
  const headerImage = post?.pageCover ? post.pageCover : siteInfo?.pageCover
  const ANALYTICS_BUSUANZI_ENABLE = siteConfig('ANALYTICS_BUSUANZI_ENABLE')
  return (
    <div
      id='post-bg'
      className='md:mb-0 -mb-5 w-full h-[30rem] relative md:flex-shrink-0 overflow-hidden bg-cover bg-center bg-no-repeat z-10'
      style={{
        backgroundColor: isDarkMode ? 'var(--heo-color-accent)' : 'var(--heo-color-primary)',
        '--heo-post-bg-accent': isDarkMode
          ? 'var(--heo-color-accent)'
          : 'var(--heo-color-primary)'
      }}>
      <style jsx>{`
        #post-bg { min-height: 32rem; height: auto; padding: 7.5rem 0 6rem; }
        #post-info { position: relative; top: auto; margin-top: 0; gap: 16px; }
        #post-info .zhiyi-post-title { line-height: 1.45; letter-spacing: -.025em; overflow-wrap: anywhere; margin: 0; }
        @media (max-width: 767px) {
          #post-bg { min-height: 31rem; padding: 6.5rem 0 5rem; }
          #post-info { padding: 0 24px; gap: 14px; }
          #post-info .zhiyi-post-title { font-size: 29px; line-height: 1.55; text-align: left; }
        }
        .zhiyi-waves { position:absolute; bottom:-1px; left:0; width:100%; height:50px; pointer-events:none; z-index:0; }
        .zhiyi-wave-track use { animation: zhiyi-wave 24s cubic-bezier(.55,.5,.45,.5) infinite; }
        .zhiyi-wave-track use:nth-child(1) { animation-delay:-2s; animation-duration:7s; opacity:.45; }
        .zhiyi-wave-track use:nth-child(2) { animation-delay:-3s; animation-duration:10s; opacity:.6; }
        .zhiyi-wave-track use:nth-child(3) { animation-delay:-4s; animation-duration:13s; opacity:.75; }
        .zhiyi-wave-track use:nth-child(4) { animation-delay:-5s; animation-duration:20s; }
        @keyframes zhiyi-wave { from { transform:translate3d(-90px,0,0); } to { transform:translate3d(85px,0,0); } }
        @media(max-width:767px) { .zhiyi-waves {height:32px;} }
        @media(prefers-reduced-motion:reduce) { .zhiyi-wave-track use {animation:none;} }
        .coverdiv:after {
          position: absolute;
          content: '';
          width: 100%;
          height: 100%;
          top: 0;
          left: 0;
          box-shadow: 110px -130px 500px 100px
            var(--heo-post-bg-accent) inset;
        }
      `}</style>

      <div
        className='w-full flex justify-center items-center'>
        {/* 文章背景图 */}
        <div
          id='post-cover-wrapper'
          style={{
            filter: 'blur(15px)'
          }}
          className='coverdiv absolute inset-0 opacity-20 lg:translate-x-96 lg:rotate-12'>
          <LazyImage
            id='post-cover'
            className='w-full h-full object-cover max-h-[50rem] min-w-[50vw] min-h-[20rem]'
            src={headerImage}
          />
        </div>

        {/* 文章文字描述 */}
        <div
          id='post-info'
          className='absolute top-48 z-10 flex flex-col space-y-4 lg:-mt-12 w-full max-w-[86rem] px-5'>
          {/* 分类+标签 */}
          <div className='flex justify-center md:justify-start items-center gap-4'>
            {post.category && (
              <>
                <SmartLink
                  href={`/category/${post.category}`}
                  className='mr-4'
                  passHref
                  legacyBehavior>
                  <div className='cursor-pointer font-sm font-bold px-3 py-1 rounded-lg hover:bg-white text-[var(--heo-color-primary-text)] bg-[var(--heo-color-primary)] dark:bg-[var(--heo-color-accent)] hover:text-[var(--heo-color-primary)] duration-200 '>
                    {post.category}
                  </div>
                </SmartLink>
              </>
            )}

            {post.tagItems && (
              <div className='hidden md:flex justify-center flex-nowrap overflow-x-auto'>
                {post.tagItems.map((tag, index) => (
                  <SmartLink
                    key={index}
                    href={`/tag/${encodeURIComponent(tag.name)}`}
                    passHref
                    className={
                      'cursor-pointer inline-block text-gray-50 hover:text-white duration-200 py-0.5 px-1 whitespace-nowrap '
                    }>
                    <div className='font-light flex items-center'>
                      <HashTag className='text-gray-200 stroke-2 mr-0.5 w-3 h-3' />{' '}
                      {tag.name + (tag.count ? `(${tag.count})` : '')}{' '}
                    </div>
                  </SmartLink>
                ))}
              </div>
            )}
          </div>

          {/* 文章Title */}
          <div className='zhiyi-post-title max-w-5xl font-bold text-3xl lg:text-5xl shadow-text-md text-white'>
            {siteConfig('POST_TITLE_ICON') && (
              <NotionIcon icon={post.pageIcon} />
            )}
            {post.title}
          </div>

          {/* 标题底部补充信息 */}
          <section className='flex-wrap dark:text-gray-200 text-opacity-70 shadow-text-md flex text-sm  justify-center md:justify-start mt-4 text-white font-light leading-8'>
            <div className='flex justify-center '>
              {!lock && (
                <div className='mr-2'>
                  <WordCount
                    wordCount={post.wordCount}
                    readTime={post.readTime}
                  />
                </div>
              )}
              {post?.type !== 'Page' && (
                <>
                  <SmartLink
                    href={`/archive#${formatDateFmt(post?.publishDate, 'yyyy-MM')}`}
                    passHref
                    className='pl-1 mr-2 cursor-pointer hover:underline'>
                    <i className='fa-regular fa-calendar'></i>{' '}
                    {post?.publishDay}
                  </SmartLink>
                </>
              )}

              <div className='pl-1 mr-2'>
                <i className='fa-regular fa-calendar-check'></i>{' '}
                {post.lastEditedDay}
              </div>
            </div>

            {/* 阅读统计 */}
            {ANALYTICS_BUSUANZI_ENABLE && (
              <div className='busuanzi_container_page_pv font-light mr-2'>
                <i className='fa-solid fa-fire-flame-curved'></i>{' '}
                <span className='mr-2 busuanzi_value_page_pv' />
              </div>
            )}
          </section>
        </div>

      </div>
      <svg className='zhiyi-waves' viewBox='0 24 150 28' preserveAspectRatio='none' aria-hidden='true' focusable='false' style={{ fill: globalDark ? 'var(--heo-color-bg-dark)' : 'var(--heo-color-bg)' }}>
        <defs><path id='zhiyi-post-wave' d='M -160 44 c 30 0 58 -18 88 -18 s 58 18 88 18 s 58 -18 88 -18 s 58 18 88 18 v 44 h -352 Z' /></defs>
        <g className='zhiyi-wave-track'><use href='#zhiyi-post-wave' x='48' y='0' /><use href='#zhiyi-post-wave' x='48' y='3' /><use href='#zhiyi-post-wave' x='48' y='5' /><use href='#zhiyi-post-wave' x='48' y='7' /></g>
      </svg>
    </div>
  )
}
