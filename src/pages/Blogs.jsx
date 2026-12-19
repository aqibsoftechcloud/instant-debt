import Seo from '@/components/seo/Seo'
import { breadcrumbJsonLd } from '@/components/seo/jsonLd'
import Breadcrumbs from '@/components/ui/Breadcrumbs'
import Reveal from '@/components/motion/Reveal'
import BlogCard from '@/components/blog/BlogCard'
import CtaSection from '@/components/sections/CtaSection'
import { getVisiblePosts, previewActive } from '@/content/blog'
import { finalCta } from '@/content/home'

export default function Blogs() {
  const posts = getVisiblePosts()
  const hasPreviewOnly = posts.length > 0 && posts.every((p) => p.placeholder)
  return (
    <>
      <Seo
        title="Blogs"
        path="/blogs"
        description="Guides and articles on debt settlement, credit card settlement and personal loan settlement in Dubai and the UAE."
        noindex={posts.length === 0 || hasPreviewOnly}
        jsonLd={breadcrumbJsonLd([{ label: 'Home', to: '/' }, { label: 'Blogs', to: '/blogs' }])}
      />
      <section className="pb-6 pt-8 md:pb-10">
        <div className="container-page">
          <Breadcrumbs crumbs={[{ label: 'Home', to: '/' }, { label: 'Blogs' }]} />
          <Reveal className="mt-8 max-w-3xl lg:mt-12">
            <h1 className="text-h1 font-display font-medium">Blogs</h1>
            <p className="mt-5 text-lead text-muted-foreground">Guides and articles on debt settlement in Dubai and the UAE.</p>
          </Reveal>
        </div>
      </section>

      <section className="section-y !pt-10">
        <div className="container-page">
          {hasPreviewOnly && previewActive && (
            <p role="note" className="mb-8 border-l-2 border-red-600 bg-mist px-4 py-3 text-sm">
              <strong>Preview mode.</strong> The card below is a layout template, not a published article. It is visible only in development
              (or with <code>VITE_BLOG_PREVIEW=true</code>) and is hidden in production builds.
            </p>
          )}
          {posts.length ? (
            <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((p) => <li key={p.slug}><BlogCard post={p} /></li>)}
            </ul>
          ) : (
            <div className="max-w-xl border border-border bg-white p-8">
              <h2 className="text-h3 font-display font-medium">No articles published yet</h2>
              <p className="mt-3 text-muted-foreground">Please check back soon, or speak with our team about your situation.</p>
            </div>
          )}
        </div>
      </section>
      <CtaSection heading={finalCta.heading} description={finalCta.description} />
    </>
  )
}
