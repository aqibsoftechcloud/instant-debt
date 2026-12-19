import { Link } from 'react-router-dom'
import { ArrowRight, Image as ImageIcon } from 'lucide-react'

export function FeaturedImage({ image, className = '' }) {
  if (image) return <img src={image.src} alt={image.alt} loading="lazy" decoding="async" className={`h-full w-full object-cover ${className}`} />
  return (
    <div role="img" aria-label="Featured image placeholder" className={`flex h-full w-full flex-col items-center justify-center gap-2 bg-mist text-muted-foreground ${className}`}>
      <ImageIcon aria-hidden="true" size={32} strokeWidth={1.25} />
      <span className="text-sm">Featured image</span>
    </div>
  )
}

export function PostMeta({ post }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground transition-colors duration-300 group-hover:text-navy-200 group-focus-within:text-navy-200">
      {post.placeholder && <span className="bg-navy-600 px-2 py-0.5 text-xs font-semibold uppercase tracking-wider text-white ring-1 ring-white/30">Template preview</span>}
      <span className="eyebrow transition-colors duration-300 group-hover:!text-white group-focus-within:!text-white">{post.category}</span>
      {post.date && <time dateTime={post.date}>{new Date(post.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</time>}
    </p>
  )
}

export default function BlogCard({ post }) {
  return (
    <article className="group relative flex h-full flex-col border border-border bg-white transition-colors duration-300 hover:border-navy-600 hover:bg-navy-600 focus-within:bg-navy-600">
      <div className="aspect-[16/10] overflow-hidden"><FeaturedImage image={post.image} className="" /></div>
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <PostMeta post={post} />
        <h2 className="mt-2 text-h3 font-display font-medium transition-colors duration-300 group-hover:text-white group-focus-within:text-white">
          <Link to={`/blogs/${post.slug}`} className="after:absolute after:inset-0 after:content-['']">{post.title}</Link>
        </h2>
        <p className="mt-2 text-[0.9375rem] text-muted-foreground transition-colors duration-300 group-hover:text-navy-200 group-focus-within:text-navy-200">{post.excerpt}</p>
        <span aria-hidden="true" className="mt-auto inline-flex items-center gap-2 pt-5 font-semibold text-heading transition-colors duration-300 group-hover:text-white group-focus-within:text-white">
          Read article <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  )
}
