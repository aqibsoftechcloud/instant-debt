import { getPost } from '@/content/blog'

/**
 * Whether a nav link must match its path exactly. Only the Blogs link has real child pages (/blogs/<slug>), and only for
 * slugs that exist. Unknown URLs under /blogs/ render the generic 404 page, which is prerendered once (404.html) and so must
 * not highlight any nav item, otherwise the prerendered HTML would not match what the browser renders for that URL.
 */
export function navEnd(link, pathname) {
  if (link.end) return true
  if (link.to === '/blogs' && pathname.startsWith('/blogs/')) return !getPost(pathname.split('/')[2])
  return true
}
