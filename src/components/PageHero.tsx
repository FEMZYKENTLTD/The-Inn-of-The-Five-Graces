import { motion, useReducedMotion } from 'motion/react'

type PageHeroProps = {
  eyebrow: string
  title: string
  lede: string
  image: { src: string; alt: string }
  /** object-position class, e.g. 'object-center' */
  objectPosition?: string
}

/** Full-width dark hero used at the top of every inner page. */
export function PageHero({ eyebrow, title, lede, image, objectPosition = 'object-center' }: PageHeroProps) {
  const reduce = useReducedMotion()
  return (
    <section className="grain relative flex min-h-[72vh] items-end overflow-hidden bg-ink">
      <img
        src={image.src}
        alt={image.alt}
        className={`absolute inset-0 h-full w-full object-cover ${objectPosition} opacity-80`}
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/25"
        aria-hidden="true"
      />
      <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-36 sm:px-8 sm:pb-20 lg:px-10">
        <motion.div
          initial={reduce ? undefined : { opacity: 0, y: 28 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="max-w-3xl"
        >
          <p className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.32em] text-turq-300 uppercase">
            <span className="h-px w-8 bg-turq-400/70" aria-hidden="true" />
            {eyebrow}
          </p>
          <h1 className="mt-6 font-display text-[clamp(2.6rem,7vw,4.75rem)] leading-[1.04] text-cream">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-cream/85 sm:text-lg">
            {lede}
          </p>
        </motion.div>
      </div>
    </section>
  )
}
