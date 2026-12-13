import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { business } from '../data/inn'

export function NotFoundPage() {
  return (
    <section className="grain relative flex min-h-[80vh] items-center bg-ink text-cream">
      <div className="mx-auto max-w-7xl px-5 py-32 sm:px-8 lg:px-10">
        <p className="text-[11px] font-semibold tracking-[0.32em] text-turq-300 uppercase">
          404
        </p>
        <h1 className="mt-6 font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.05]">
          This path leads beyond the courtyard.
        </h1>
        <p className="mt-6 max-w-xl text-base leading-8 text-cream/75">
          The page you are looking for does not exist. Return to the inn's homepage,
          or call {business.phoneDisplay} if you need assistance.
        </p>
        <Link
          to="/"
          className="group mt-10 inline-flex items-center gap-2.5 rounded-full bg-cream px-7 py-3.5 text-[12px] font-semibold tracking-[0.18em] text-ink uppercase transition-colors hover:bg-turq-300"
        >
          <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5" aria-hidden="true" />
          Back to home
        </Link>
      </div>
    </section>
  )
}
