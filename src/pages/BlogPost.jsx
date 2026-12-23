import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import Seo from '@/components/seo/Seo'
import { blogPostingJsonLd, breadcrumbJsonLd } from '@/components/seo/jsonLd'
import { absoluteUrl, site } from '@/config/site'
import Breadcrumbs from '@/components/ui/Breadcrumbs'
import { FeaturedImage, PostMeta } from '@/components/blog/BlogCard'
import LeadForm from '@/components/forms/LeadForm'
import CtaSection from '@/components/sections/CtaSection'
import NotFound from '@/pages/NotFound'
import Button from '@/components/ui/Button'
import BlogCard from '@/components/blog/BlogCard'
import { consultationCta } from '@/config/navigation'
import { getPost, getRelatedPosts } from '@/content/blog'
import { finalCta } from '@/content/home'

const h2Cls = 'mt-14 border-t border-border pt-9 text-[1.625rem] font-display font-medium leading-[1.2] text-heading first:mt-0 first:border-t-0 first:pt-0 md:text-[1.875rem]'
const h3Cls = 'mt-9 text-[1.1875rem] font-semibold leading-snug text-heading md:text-[1.3125rem]'
const pCls = 'mt-5 text-[1.0625rem] leading-[1.8] first:mt-0 md:text-[1.125rem]'
const listCls = 'mt-5 space-y-3 pl-6 text-[1.0625rem] leading-[1.75] marker:text-navy-600 md:text-[1.125rem]'

function Block({ b }) {
  if (b.type === 'h2') return <h2 className={h2Cls}>{b.text}</h2>
  if (b.type === 'h3') return <h3 className={h3Cls}>{b.text}</h3>
  if (b.type === 'ul')
    return (
      <ul className={`${listCls} list-disc`}>
        {b.items.map((i) => <li key={i} className="pl-1">{i}</li>)}
      </ul>
    )
  if (b.type === 'ol')
    return (
      <ol className={`${listCls} list-decimal marker:font-semibold`}>
        {b.items.map((i) => <li key={i} className="pl-2">{i}</li>)}
      </ol>
    )
  if (b.type === 'table')
    return (
      <div className="mt-7 overflow-x-auto border border-border" tabIndex={0} role="region" aria-label="Comparison table">
        <table className="w-full min-w-[34rem] border-collapse text-left text-[0.9375rem] leading-snug">
          <thead>
            <tr className="bg-navy-600 text-white">
              {b.head.map((h, n) => <th key={n} scope="col" className="px-4 py-3 font-semibold">{h || <span className="sr-only">Aspect</span>}</th>)}
            </tr>
          </thead>
          <tbody>
            {b.rows.map((r) => (
              <tr key={r[0]} className="border-t border-border odd:bg-white even:bg-mist">
                {r.map((cell, n) => (n === 0
                  ? <th key={n} scope="row" className="px-4 py-3 font-semibold text-heading">{cell}</th>
                  : <td key={n} className="px-4 py-3 align-top">{cell}</td>))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  return <p className={pCls}>{b.text}</p>
}

export default function BlogPost() {
  const { slug } = useParams()
  const post = getPost(slug)
  if (!post) return <NotFound />
  const related = getRelatedPosts(post, 3)
  return (
    <>
      <Seo
        title={post.title}
        description={post.excerpt}
        path={`/blogs/${post.slug}`}
        type="article"
        noindex={post.placeholder}
        image={post.image?.src}
        imageAlt={post.image?.alt}
        jsonLd={[
          breadcrumbJsonLd([{ label: 'Home', to: '/' }, { label: 'Blogs', to: '/blogs' }, { label: post.title, to: `/blogs/${post.slug}` }]),
          blogPostingJsonLd({ post, url: absoluteUrl(`/blogs/${post.slug}`), imageUrl: post.image ? absoluteUrl(post.image.src) : '', organizationName: site.brandName }),
        ]}
      />

      <header data-surface="dark" className="bg-[linear-gradient(115deg_in_oklab,var(--color-navy-600)_0%,var(--color-red-700)_100%)] text-foreground">
        <div className="container-page pb-10 pt-6 md:pb-14 lg:pb-16">
          <Breadcrumbs crumbs={[{ label: 'Home', to: '/' }, { label: 'Blogs', to: '/blogs' }, { label: post.title }]} />
          <div className="mt-8 max-w-4xl lg:mt-10">
            <div className="[&_.eyebrow]:!text-white/90"><PostMeta post={post} /></div>
            <h1 className="mt-4 max-w-[26ch] text-balance text-h1 font-display font-medium leading-[1.12] tracking-[-0.01em] sm:max-w-none">{post.title}</h1>
            {post.author && <p className="mt-5 text-sm text-white/75">By {post.author}</p>}
          </div>
        </div>
      </header>

      <div className="section-y">
        <div className="container-page grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <article className="min-w-0 lg:col-span-7">
            {post.image && <div className="mb-10 aspect-[1200/630] overflow-hidden"><FeaturedImage image={post.image} eager /></div>}
            <div>
              {post.placeholder && (
                <p role="note" className="mb-8 border-l-2 border-red-600 bg-mist px-4 py-3 text-sm">
                  <strong>Template preview.</strong> This is not a published article.
                </p>
              )}
              {post.body.map((b, i) => <Block key={i} b={b} />)}
            </div>
            <aside aria-label="Free consultation" className="mt-12 flex flex-col gap-5 rounded-card border border-border bg-white p-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
              <div>
                <p className="font-display text-[1.25rem] font-medium leading-snug text-heading">Talk to our team about your situation</p>
                <p className="mt-2 text-[0.9375rem] text-muted-foreground">{finalCta.description}</p>
              </div>
              <Button to={consultationCta.to} arrow size="md" className="shrink-0 self-start sm:self-center">{consultationCta.label}</Button>
            </aside>
            <div className="mt-10 border-t border-border pt-6"><Link to="/blogs" className="inline-flex min-h-11 items-center gap-2 font-semibold text-heading underline-offset-4 hover:underline">
              <ArrowLeft aria-hidden="true" size={18} /> All articles
            </Link></div>
          </article>

          <aside aria-label="Free consultation" className="lg:sticky lg:top-28 lg:col-span-5">
            <LeadForm heading="Get Your Free Consultation" />
          </aside>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="border-t border-border bg-white py-12 lg:py-14">
          <div className="container-page">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <h2 id="related-title" className="text-h2 font-display font-medium">Related articles</h2>
              <Button to="/blogs" variant="secondary" size="md" arrow className="self-start sm:self-auto">View All Articles</Button>
            </div>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p, i) => <li key={p.slug} className={i === 2 ? 'sm:max-lg:hidden' : undefined}><BlogCard post={p} compact /></li>)}
            </ul>
          </div>
        </section>
      )}

      <CtaSection heading={finalCta.heading} description={finalCta.description} />
    </>
  )
}
