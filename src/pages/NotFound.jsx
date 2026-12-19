import Seo from '@/components/seo/Seo'
import Button from '@/components/ui/Button'

export default function NotFound() {
  return (
    <section className="section-y">
      <Seo title="Page not found" noindex />
      <div className="container-page max-w-3xl">
        <p className="eyebrow mb-4">Error 404</p>
        <h1 className="text-h1 font-display font-medium">We can&rsquo;t find that page</h1>
        <p className="mt-5 text-lead text-muted-foreground">The page may have moved or the address may be mistyped.</p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Button to="/" arrow>Back to home</Button>
          <Button to="/contact" variant="secondary">Contact us</Button>
        </div>
      </div>
    </section>
  )
}
