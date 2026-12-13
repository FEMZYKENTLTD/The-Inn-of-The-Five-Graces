import { Check } from 'lucide-react'
import { business, photos } from '../data/inn'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { CtaBand, SectionIntro } from '../components/ui'

const roomFacts = [
  'Kitchens in some rooms',
  'Air-conditioned',
  'Free Wi-Fi',
  'Room service',
  'Free breakfast',
] as const

const gallery = [
  { photo: photos.roomKiva, tall: true },
  { photo: photos.roomCarved, tall: false },
  { photo: photos.roomStone, tall: false },
  { photo: photos.suiteBeams, tall: true },
  { photo: photos.suiteColorful, tall: false },
  { photo: photos.exteriorDay, tall: false },
] as const

export function AccommodationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Accommodations"
        title="A collection of historic buildings"
        lede="The inn is made up of historic adobe and stone buildings. The property's own photography shows rooms composed with carved woodwork, painted ceilings, stone hearths and layered textiles."
        image={photos.suiteBeams}
        objectPosition="object-[50%_35%]"
      />

      {/* Intro + verified room facts */}
      <section className="relative bg-cream py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
            <Reveal>
              <SectionIntro
                eyebrow="The rooms"
                title="No two rooms alike"
                lede="Historic adobe walls, exposed beams and hand-finished surfaces give each space its own character. Where the listing documents specific room features, we list them below — everything else is best discovered in person."
              />
            </Reveal>

            <Reveal delay={0.12}>
              <div className="rounded-[1.75rem] border border-clay-200 bg-sand/60 p-8 sm:p-10">
                <h3 className="text-[11px] font-semibold tracking-[0.28em] text-turq-700 uppercase">
                  Documented room features
                </h3>
                <ul className="mt-7 space-y-4">
                  {roomFacts.map((fact) => (
                    <li key={fact} className="flex items-center gap-3.5 text-[15px] text-ink/80">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-turq-600/15 text-turq-700">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      {fact}
                    </li>
                  ))}
                </ul>
                <p className="mt-8 border-t border-clay-200 pt-6 text-[13px] leading-6 text-ink/55">
                  Room features are stated on the business's Google Maps listing. Room
                  categories, bedding configurations and rates are not published here —
                  please call {business.phoneDisplay} or visit{' '}
                  <a
                    href={business.websiteHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-turq-700 underline decoration-turq-700/30 underline-offset-4 transition-colors hover:decoration-turq-700"
                  >
                    {business.website}
                  </a>{' '}
                  for details.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Editorial photo gallery */}
      <section className="relative overflow-hidden bg-sand py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionIntro
              eyebrow="Gallery"
              title="Seen through the property's own lens"
              lede="These photographs depict the inn's guest rooms, suites and courtyards."
            />
          </Reveal>

          <div className="mt-14 columns-1 gap-6 sm:columns-2 lg:columns-3 [&>figure]:mb-6">
            {gallery.map((item, index) => (
              <Reveal key={item.photo.src} delay={(index % 3) * 0.08}>
                <figure className="group break-inside-avoid">
                  <div className="overflow-hidden rounded-[1.5rem]">
                    <img
                      src={item.photo.src}
                      alt={item.photo.alt}
                      className={`w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] ${
                        item.tall ? 'h-[26rem] sm:h-[32rem]' : 'h-[20rem] sm:h-[24rem]'
                      }`}
                      loading="lazy"
                    />
                  </div>
                  <figcaption className="mt-3.5 flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.22em] text-clay-800/70 uppercase">
                    <span className="h-px w-6 bg-clay-400" aria-hidden="true" />
                    {item.photo.caption}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Detail strip */}
      <section className="relative bg-cream py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: 'Check-in', value: business.checkIn },
              { label: 'Check-out', value: business.checkOut },
              { label: 'Rating', value: `${business.rating} / 5` },
              { label: 'Google reviews', value: business.reviewCount },
            ].map((item, index) => (
              <Reveal key={item.label} delay={index * 0.07}>
                <div className="rounded-2xl border border-clay-200/80 bg-white/50 px-7 py-8">
                  <p className="text-[11px] font-semibold tracking-[0.24em] text-turq-700 uppercase">
                    {item.label}
                  </p>
                  <p className="mt-3 font-display text-3xl text-clay-800">{item.value}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <p className="mt-8 text-[12px] leading-6 text-ink/50">
              Check-in and check-out times as published on the Google Maps listing.
              Rating shown is the Google rating ({business.rating} from{' '}
              {business.reviewCount} reviews).
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
