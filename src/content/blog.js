/**
 * Blog data. NO real articles exist yet. Entries flagged `placeholder: true` are layout previews only:
 * they render only in development (or when VITE_BLOG_PREVIEW=true), are labelled "Template preview",
 * are noindex, have no author or publication date, and are never shown as published articles.
 * Real posts: add objects with placeholder:false, a real ISO `date`, `author` (optional), category, image {src, alt}, body blocks.
 */
export const posts = [
  {
    slug: 'sample-article-template',
    placeholder: true,
    title: 'Sample article layout',
    category: 'Template',
    excerpt: 'This card shows how a real article will appear in the listing once content is supplied.',
    date: null,
    author: null,
    image: null,
    body: [
      { type: 'p', text: 'This page is a layout preview of the article template. It is not a published article and contains no real content.' },
      { type: 'h2', text: 'Section heading' },
      { type: 'p', text: 'Body paragraphs appear here at a comfortable reading width with generous line spacing.' },
      { type: 'ul', items: ['Lists are supported', 'Headings create a clear outline', 'Images can include captions'] },
    ],
  },
]

const previewEnabled = import.meta.env.DEV || import.meta.env.VITE_BLOG_PREVIEW === 'true'

export const getVisiblePosts = () => posts.filter((p) => !p.placeholder || previewEnabled)
export const getPost = (slug) => getVisiblePosts().find((p) => p.slug === slug)
export const previewActive = previewEnabled
