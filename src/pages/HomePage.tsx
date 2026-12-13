import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronDown, MapPin, Navigation, Star } from 'lucide-react'
import { business, photos } from '../data/inn'
import { AmenityIcon } from '../components/AmenityIcon'
import { Reveal } from '../components/Reveal'
import { ButtonLink, CtaBand, SectionIntro } from '../components/ui'

const stats = [
  { id: 'rating', value: business.rating, label: `Google rating · ${business.reviewCount} reviews`, icon: Star },
  { id: 'plaza', value: '3 blocks', label: 'from Santa Fe Plaza', icon: MapPin },
  { id: 'okeeffe', value: '11 min walk', label: "to the Georgia O'Keeffe Museum", icon: Navigation },
] as const

const highlights = [
  {
    id: 'adobe',
    title: 'Historic adobe & stone',
    text: 'The inn is made up of a collection of historic adobe and stone buildings.',
  },
  {
    id: 'rooms',
    title: 'Rooms with character',
    text: 'Photography from the property shows hand-carved doors, painted ceilings, layered textiles and corner fireplaces. Some rooms include kitchens.',
  },
  {
    id: 'place',
    title: 'In the heart of Santa Fe',
    text: 'Three blocks from the Santa Fe Plaza and an 11 minute walk from the Georgia O’Keeffe Museum.',
  },
] as const

export function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.12])
  const heroTextY = useTransform(scrollYProgress, [0, 1], [0, 72])

  return (
    <>
      {/* ——— Hero ——— */}
      <div ref={heroRef} className="grain relative flex min-h-[100svh] items-center overflow-hidden bg-ink">
        <motion.img
          src={photos.heroDusk.src}
          alt={photos.heroDusk.alt}
          className="absolute inset-0 h-full w-full object-cover"
          style={reduce ? undefined : { scale: heroScale }}
          initial={reduce ? undefined : { scale: 1.08 }}
          animate={reduce ? undefined : { scale: 1 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/35 to-ink/85"
          aria-hidden="true"
        />

        <motion.div
          className="relative mx-auto w-full max-w-7xl px-5 pb-24 pt-32 sm:px-8 lg:px-10"
          style={reduce ? undefined : { y: heroTextY }}
        >
          <div className="max-w-3xl">
            <motion.p
              className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[11px] font-semibold tracking-[0.32em] text-turq-300 uppercase"
              initial={reduce ? undefined : { opacity: 0, y: 18 }}
              animate={reduce ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25, ease: 'easeOut' }}
            >
              <span className="h-px w-8 bg-turq-400/70" aria-hidden="true" />
              Santa Fe, New Mexico
              <span className="text-turq-400/50" aria-hidden="true">
                ·
              </span>
              5-Star Hotel
            </motion.p>

            <motion.h1
              className="mt-7 font-display text-[clamp(2.9rem,8.5vw,5.9rem)] leading-[1.02] text-cream"
              initial={reduce ? undefined : { opacity: 0, y: 30 }}
              animate={reduce ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              The Inn of
              <br />
              The Five Graces
            </motion.h1>

            <motion.p
              className="mt-8 max-w-xl text-base leading-8 text-cream/85 sm:text-lg"
              initial={reduce ? undefined : { opacity: 0, y: 24 }}
              animate={reduce ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55, ease: 'easeOut' }}
            >
              A collection of historic adobe and stone buildings — three blocks from the
              Santa Fe Plaza and an 11 minute walk from the Georgia O’Keeffe Museum.
            </motion.p>

            <motion.div
              className="mt-10 flex flex-wrap items-center gap-4"
              initial={reduce ? undefined : { opacity: 0, y: 20 }}
              animate={reduce ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7, ease: 'easeOut' }}
            >
              <ButtonLink href={business.phoneHref} variant="light" icon="phone">
                {business.phoneDisplay}
              </ButtonLink>
              <ButtonLink href="#discover" variant="outline-light">
                Discover the inn
              </ButtonLink>
            </motion.div>
          </div>
        </motion.div>

        <motion.a
          href="#discover"
          aria-label="Scroll to content"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-cream/70 transition-colors hover:text-cream"
          initial={reduce ? undefined : { opacity: 0 }}
          animate={reduce ? undefined : { opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <motion.span
            className="block"
            animate={reduce ? undefined : { y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          >
            <ChevronDown className="h-6 w-6" aria-hidden="true" />
          </motion.span>
        </motion.a>
      </div>

      {/* ——— Introduction ——— */}
      <section id="discover" className="relative scroll-mt-24 bg-cream py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <SectionIntro
                eyebrow="Welcome"
                title="A historic inn in downtown Santa Fe"
                lede={business.description}
              />
              <div className="mt-9 space-y-5">
                {highlights.map((item, index) => (
                  <Reveal key={item.id} delay={0.1 + index * 0.08}>
                    <div className="flex gap-4">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-turq-600"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="font-display text-lg text-ink">{item.title}</h3>
                        <p className="mt-1.5 text-[15px] leading-7 text-ink/70">{item.text}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <figure className="relative">
                <div className="overflow-hidden rounded-[2rem] shadow-[0_40px_90px_-40px_rgba(74,44,29,0.45)]">
                  <img
                    src={photos.exteriorWide.src}
                    alt={photos.exteriorWide.alt}
                    className="h-[34rem] w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <figcaption className="absolute -bottom-5 left-6 rounded-2xl bg-ink/90 px-5 py-3 text-[11px] font-semibold tracking-[0.22em] text-cream/90 uppercase backdrop-blur-sm">
                  {photos.exteriorWide.caption}
                </figcaption>
                <div
                  className="absolute -top-6 -right-6 -z-10 h-32 w-32 rounded-full bg-turq-200/70 blur-2xl"
                  aria-hidden="true"
                />
              </figure>
            </Reveal>
          </div>

          {/* Stat strip */}
          <Reveal delay={0.1}>
            <dl className="mt-24 grid gap-px overflow-hidden rounded-3xl bg-ink/10 sm:grid-cols-3">
              {stats.map((stat) => (
                <div key={stat.id} className="bg-sand/70 px-8 py-10">
                  <dt className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.22em] text-clay-800/70 uppercase">
                    <stat.icon className="h-4 w-4 text-turq-700" aria-hidden="true" />
                    {stat.label}
                  </dt>
                  <dd className="mt-3 font-display text-3xl text-clay-800">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* ——— Accommodations teaser ——— */}
      <section className="relative overflow-hidden bg-sand py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <Reveal>
              <SectionIntro
                eyebrow="Accommodations"
                title="Rooms shaped by history and craft"
                lede="Each photograph from the property reveals a different composition of carved woodwork, painted surfaces, stone hearths and layered textiles — no two rooms alike."
              />
            </Reveal>
            <Reveal delay={0.15}>
              <Link
                to="/accommodations"
                className="group inline-flex items-center gap-2.5 text-[12px] font-semibold tracking-[0.2em] text-clay-800 uppercase transition-colors hover:text-turq-700"
              >
                Explore accommodations
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { photo: photos.roomKiva, span: 'lg:mt-12' },
              { photo: photos.roomCarved, span: '' },
              { photo: photos.suiteColorful, span: 'lg:-mt-6' },
            ].map((item, index) => (
              <Reveal key={item.photo.src} delay={index * 0.1}>
                <figure className={`group ${item.span}`}>
                  <div className="overflow-hidden rounded-[1.75rem]">
                    <img
                      src={item.photo.src}
                      alt={item.photo.alt}
                      className="h-80 w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] sm:h-96"
                      loading="lazy"
                    />
                  </div>
                  <figcaption className="mt-4 text-[11px] font-semibold tracking-[0.22em] text-clay-800/70 uppercase">
                    {item.photo.caption}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ——— Immersive band ——— */}
      <section className="grain relative overflow-hidden bg-ink">
        <img
          src={photos.poolDusk.src}
          alt={photos.poolDusk.alt}
          className="absolute inset-0 h-full w-full object-cover opacity-55"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-ink/30" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-5 py-28 sm:px-8 sm:py-36 lg:px-10">
          <Reveal>
            <blockquote className="max-w-2xl">
              <p className="font-display text-[clamp(1.9rem,4.2vw,3.1rem)] leading-[1.22] text-cream">
                “A collection of historic adobe and stone buildings, three blocks from
                Santa Fe Plaza.”
              </p>
              <footer className="mt-8 flex items-center gap-3 text-[11px] font-semibold tracking-[0.26em] text-turq-300 uppercase">
                <span className="h-px w-10 bg-turq-400/70" aria-hidden="true" />
                As described on the Google Maps listing
              </footer>
            </blockquote>
          </Reveal>
        </div>
      </section>

      {/* ——— Amenities preview ——— */}
      <section className="relative bg-cream py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionIntro
              eyebrow="Amenities"
              title="Everything the listing documents"
              lede="From the outdoor pool and spa to free breakfast and airport shuttle — these are the amenities published on the business's Google Maps listing."
              align="center"
            />
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
              {[
                ['Waves', 'Outdoor pool'],
                ['Flower2', 'Spa'],
                ['Coffee', 'Free breakfast'],
                ['Utensils', 'Restaurant'],
                ['Wifi', 'Free Wi-Fi'],
                ['CircleParking', 'Free parking'],
                ['CookingPot', 'Kitchens in some rooms'],
                ['Plane', 'Airport shuttle'],
              ].map(([icon, label]) => (
                <li key={label} className="flex flex-col items-center gap-3 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sand text-clay-700">
                    <AmenityPreviewIcon name={icon} />
                  </span>
                  <span className="text-[13px] font-medium text-ink/75">{label}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-14 text-center">
              <Link
                to="/amenities"
                className="group inline-flex items-center gap-2.5 text-[12px] font-semibold tracking-[0.2em] text-clay-800 uppercase transition-colors hover:text-turq-700"
              >
                View all amenities
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ——— Location teaser ——— */}
      <section className="relative overflow-hidden bg-turq-700 py-24 text-cream sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <Reveal>
              <SectionIntro
                eyebrow="Location"
                title="Three blocks from the Santa Fe Plaza"
                lede="150 East De Vargas Street puts the Santa Fe Plaza within an easy walk, with the Georgia O’Keeffe Museum just 11 minutes away on foot."
                tone="dark"
              />
              <div className="mt-9 flex flex-wrap gap-4">
                <ButtonLink href={business.directionsHref} variant="light" external icon="arrow">
                  Get directions
                </ButtonLink>
                <ButtonLink href="/visit" variant="outline-light">
                  Plan your visit
                </ButtonLink>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <figure>
                <div className="overflow-hidden rounded-[2rem] shadow-[0_40px_90px_-40px_rgba(15,40,38,0.6)]">
                  <img
                    src={photos.courtyard.src}
                    alt={photos.courtyard.alt}
                    className="h-[28rem] w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <figcaption className="mt-4 text-[11px] font-semibold tracking-[0.22em] text-turq-200 uppercase">
                  {photos.courtyard.caption}
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}

/** Small helper so the icon list above stays terse. */
function AmenityPreviewIcon({ name }: { name: string }) {
  return <AmenityIcon name={name} className="h-6 w-6" />
}
