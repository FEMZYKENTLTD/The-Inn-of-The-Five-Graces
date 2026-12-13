import {
  Clock,
  ExternalLink,
  Footprints,
  Globe,
  MapPin,
  Navigation,
  Phone,
} from 'lucide-react'
import { arrival, business, locationFacts, photos } from '../data/inn'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { ButtonLink, CtaBand, SectionIntro } from '../components/ui'

const osmEmbed = `https://www.openstreetmap.org/export/embed.html?bbox=${business.longitude - 0.005}%2C${business.latitude - 0.003}%2C${business.longitude + 0.005}%2C${business.latitude + 0.003}&layer=mapnik&marker=${business.latitude}%2C${business.longitude}`

export function VisitPage() {
  return (
    <>
      <PageHero
        eyebrow="Visit & Contact"
        title="150 East De Vargas Street"
        lede="Three blocks from the Santa Fe Plaza, in the heart of Santa Fe's historic district. Call the inn directly or open directions in Google Maps."
        image={photos.exteriorDay}
        objectPosition="object-[50%_45%]"
      />

      {/* Address + map */}
      <section className="relative bg-cream py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
            <div className="lg:col-span-2">
              <Reveal>
                <SectionIntro
                  eyebrow="Find us"
                  title="In Santa Fe's historic core"
                  lede="The inn sits on East De Vargas Street, a short walk from the Santa Fe Plaza."
                />

                <address className="mt-10 space-y-6 not-italic">
                  <div className="flex items-start gap-4">
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-turq-600/15 text-turq-700">
                      <MapPin className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold tracking-[0.24em] text-turq-700 uppercase">
                        Address
                      </p>
                      <p className="mt-2 text-[17px] leading-7 text-ink">
                        {business.street}
                        <br />
                        {business.city}, {business.region} {business.postal}
                      </p>
                      <p className="mt-2 text-[12px] tracking-[0.12em] text-ink/50 uppercase">
                        Plus code: {business.plusCode}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-turq-600/15 text-turq-700">
                      <Phone className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold tracking-[0.24em] text-turq-700 uppercase">
                        Phone
                      </p>
                      <a
                        href={business.phoneHref}
                        className="mt-2 block text-[17px] leading-7 text-ink transition-colors hover:text-turq-700"
                      >
                        {business.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-turq-600/15 text-turq-700">
                      <Globe className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold tracking-[0.24em] text-turq-700 uppercase">
                        Official website
                      </p>
                      <a
                        href={business.websiteHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-2 text-[17px] leading-7 text-ink transition-colors hover:text-turq-700"
                      >
                        {business.website}
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </address>

                <div className="mt-10 flex flex-wrap gap-4">
                  <ButtonLink href={business.directionsHref} external icon="arrow">
                    Get directions
                  </ButtonLink>
                  <ButtonLink href={business.phoneHref} variant="outline-dark" icon="phone">
                    Call the inn
                  </ButtonLink>
                </div>
              </Reveal>
            </div>

            {/* Map */}
            <Reveal delay={0.12} className="lg:col-span-3">
              <div className="overflow-hidden rounded-[2rem] border border-clay-200 shadow-[0_40px_90px_-48px_rgba(36,24,18,0.5)]">
                <iframe
                  title={`Map showing ${business.name} at ${business.addressLine}`}
                  src={osmEmbed}
                  className="h-[26rem] w-full border-0 sm:h-[32rem]"
                  loading="lazy"
                />
                <div className="flex flex-wrap items-center justify-between gap-3 bg-sand/80 px-6 py-4">
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-ink/60 uppercase">
                    {business.latitude.toFixed(4)}, {business.longitude.toFixed(4)}
                  </p>
                  <a
                    href={business.mapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-turq-700 uppercase transition-colors hover:text-turq-600"
                  >
                    Open in Google Maps
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Getting here + arrival */}
      <section className="relative overflow-hidden bg-sand py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-3">
            <Reveal>
              <div>
                <p className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.3em] text-turq-700 uppercase">
                  <span className="h-px w-8 bg-turq-600/60" aria-hidden="true" />
                  On foot
                </p>
                <ul className="mt-8 space-y-7">
                  {locationFacts.map((fact) => (
                    <li key={fact.id} className="flex items-start gap-4">
                      <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-clay-700/10 text-clay-700">
                        <Footprints className="h-4.5 w-4.5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-display text-2xl text-clay-800">{fact.label}</p>
                        <p className="mt-1 text-[15px] leading-7 text-ink/70">{fact.detail}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div>
                <p className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.3em] text-turq-700 uppercase">
                  <span className="h-px w-8 bg-turq-600/60" aria-hidden="true" />
                  Arrival
                </p>
                <ul className="mt-8 space-y-7">
                  {arrival.map((item) => (
                    <li key={item.id} className="flex items-start gap-4">
                      <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-clay-700/10 text-clay-700">
                        <Clock className="h-4.5 w-4.5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-[11px] font-semibold tracking-[0.22em] text-ink/55 uppercase">
                          {item.label}
                        </p>
                        <p className="mt-1.5 font-display text-2xl text-clay-800">{item.value}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div>
                <p className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.3em] text-turq-700 uppercase">
                  <span className="h-px w-8 bg-turq-600/60" aria-hidden="true" />
                  Getting here
                </p>
                <div className="mt-8 rounded-[1.5rem] border border-clay-200 bg-cream/70 p-7">
                  <div className="flex items-start gap-4">
                    <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-clay-700/10 text-clay-700">
                      <Navigation className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[15px] leading-7 text-ink/75">
                        An <strong className="font-semibold text-ink">airport shuttle</strong>{' '}
                        is listed among the inn's amenities. For shuttle arrangements,
                        please call the inn directly.
                      </p>
                      <a
                        href={business.phoneHref}
                        className="mt-4 inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.18em] text-turq-700 uppercase transition-colors hover:text-turq-600"
                      >
                        <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                        {business.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Contact routes */}
      <section className="relative bg-cream py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionIntro
              eyebrow="Contact"
              title="Speak with the inn directly"
              lede="This demonstration website does not process reservations or messages. Use the verified contact routes below."
              align="center"
            />
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mx-auto mt-12 grid max-w-3xl gap-6 sm:grid-cols-2">
              <a
                href={business.phoneHref}
                className="group rounded-[1.5rem] border border-clay-200 bg-white/60 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-turq-600/50 hover:shadow-[0_28px_60px_-30px_rgba(36,24,18,0.4)]"
              >
                <Phone className="h-6 w-6 text-turq-700" aria-hidden="true" />
                <p className="mt-5 text-[11px] font-semibold tracking-[0.24em] text-ink/55 uppercase">
                  Call
                </p>
                <p className="mt-2 font-display text-2xl text-ink transition-colors group-hover:text-clay-700">
                  {business.phoneDisplay}
                </p>
              </a>
              <a
                href={business.websiteHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-[1.5rem] border border-clay-200 bg-white/60 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-turq-600/50 hover:shadow-[0_28px_60px_-30px_rgba(36,24,18,0.4)]"
              >
                <Globe className="h-6 w-6 text-turq-700" aria-hidden="true" />
                <p className="mt-5 text-[11px] font-semibold tracking-[0.24em] text-ink/55 uppercase">
                  Official website
                </p>
                <p className="mt-2 inline-flex items-center gap-2 font-display text-2xl text-ink transition-colors group-hover:text-clay-700">
                  {business.website}
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </p>
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mx-auto mt-10 max-w-xl text-center text-[12px] leading-6 text-ink/50">
              No bookings, payments or messages are processed on this website. All
              reservations are handled by the business through its own channels.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
