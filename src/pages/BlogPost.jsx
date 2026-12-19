import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import Seo from '@/components/seo/Seo'
import { breadcrumbJsonLd } from '@/components/seo/jsonLd'
import Breadcrumbs from '@/components/ui/Breadcrumbs'
import { FeaturedImage, PostMeta } from '@/components/blog/BlogCard'
import CtaSection from '@/components/sections/CtaSection'
import NotFound from '@/pages/NotFound'
import { getPost } from '@/content/blog'
import { finalCta } from '@/content/home'

function Block({ b }) {
  if (b.type === 'h2') return <h2 className="mt-12 text-h2 font-display font-medium">{b.text}</h2>
  if (b.type === 'ul')
    return <ul className="mt-6 list-disc space-y-2 pl-6 marker:text-red-600">{b.items.map((i) => <li key={i}>{i}</li>)}</ul>
  return <p className="mt-6 text-[1.125rem] leading-[1.75]">{b.text}</p>
}

export default function BlogPost() {
  const { slug } = useParams()
  const post = getPost(slug)
  if (!post) return <NotFound />
  return (
    <>
      <Seo
        title={post.title}
        description={post.excerpt}
        path={`/blogs/${post.slug}`}
        type="article"
        noindex={post.placeholder}
        jsonLd={breadcrumbJsonLd([{ label: 'Home', to: '/' }, { label: 'Blogs', to: '/blogs' }, { label: post.title, to: `/blogs/${post.slug}` }])}
      />
      <article className="pb-16 pt-8 md:pb-24">
        <div className="container-page">
          <Breadcrumbs crumbs={[{ label: 'Home', to: '/' }, { label: 'Blogs', to: '/blogs' }, { label: post.title }]} />
        </div>
        <header className="container-prose mt-10 lg:mt-16">
          <PostMeta post={post} />
          <h1 className="mt-4 text-h1 font-display font-medium">{post.title}</h1>
          <p className="mt-5 text-lead text-muted-foreground">{post.excerpt}</p>
          {post.author && <p className="mt-4 text-sm text-muted-foreground">By {post.author}</p>}
        </header>
        <div className="container-page mt-10 lg:mt-14"><div className="aspect-[16/8] overflow-hidden"><FeaturedImage image={post.image} /></div></div>
        <div className="container-prose">
          {post.placeholder && (
            <p role="note" className="mt-10 border-l-2 border-red-600 bg-mist px-4 py-3 text-sm">
              <strong>Template preview.</strong> This is not a published article.
            </p>
          )}
          {post.body.map((b, i) => <Block key={i} b={b} />)}
          <Link to="/blogs" className="mt-14 inline-flex min-h-11 items-center gap-2 font-semibold text-heading underline-offset-4 hover:underline">
            <ArrowLeft aria-hidden="true" size={18} /> All articles
          </Link>
        </div>
      </article>
      <CtaSection heading={finalCta.heading} description={finalCta.description} />
    </>
  )
}
