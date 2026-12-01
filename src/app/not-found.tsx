import { Action } from '@/components/portfolio/ui'

export default function NotFound() {
  return (
    <main className="section-shell py-20">
      <h1 className="text-4xl font-bold">Page not found</h1>
      <p className="mt-4 text-slate">The page you’re looking for may have moved or been taken down.</p>
      <div className="mt-6"><Action href="/" variant="secondary">Back to Home</Action></div>
    </main>
  )
}
