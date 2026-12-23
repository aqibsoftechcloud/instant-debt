import { Link } from 'react-router-dom'
import { ArrowRight, Image as ImageIcon } from 'lucide-react'

export function FeaturedImage({ image, className = '', eager = false }) {
  if (image) return <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading={eager ? 'eager' : 'lazy'} decoding="async" className={`h-full w-full object-cover ${className}`} />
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

export default function BlogCard({ post, compact = false }) {
  return (
    <article className="group relative flex h-full flex-col rounded-card border border-border bg-white transition-colors duration-300 hover:border-navy-600 hover:bg-navy-600 focus-within:bg-navy-600">
      <div className={`overflow-hidden rounded-t-[calc(var(--radius-card)-1px)] ${compact ? 'aspect-[16/9]' : 'aspect-[16/10]'}`}><FeaturedImage image={post.image} className={compact ? 'transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100' : ''} /></div>
      <div className={`flex flex-1 flex-col ${compact ? 'p-4 md:p-5' : 'p-5 md:p-6'}`}>
        <PostMeta post={post} />
        <h2 className={`mt-2 font-display font-medium ${compact ? 'line-clamp-2 text-[1.125rem] leading-snug' : 'line-clamp-3 text-h3'} transition-colors duration-300 group-hover:text-white group-focus-within:text-white`}>
          <Link to={`/blogs/${post.slug}`} className="after:absolute after:inset-0 after:content-['']">{post.title}</Link>
        </h2>
        <p className={`mt-2 text-[0.9375rem] text-muted-foreground ${compact ? 'line-clamp-2' : 'line-clamp-3'} transition-colors duration-300 group-hover:text-navy-200 group-focus-within:text-navy-200`}>{post.excerpt}</p>
        <span aria-hidden="true" className={`mt-auto inline-flex items-center gap-2 font-semibold ${compact ? 'pt-4 text-[0.9375rem]' : 'pt-5'} text-heading transition-colors duration-300 group-hover:text-white group-focus-within:text-white`}>
          Read article <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  )
}
