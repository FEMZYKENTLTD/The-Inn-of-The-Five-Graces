import { amenities, amenityGroups, photos, type Amenity } from '../data/inn'
import { AmenityIcon } from '../components/AmenityIcon'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { CtaBand, SectionIntro } from '../components/ui'

const groupOrder: Amenity['group'][] = ['wellness', 'dining', 'services', 'comfort']

const interludes = [
  {
    photo: photos.poolSoaking,
    kicker: 'Outdoor pool',
    text: 'The listing documents an outdoor pool and spa.',
    reverse: false,
  },
  {
    photo: photos.courtyard,
    kicker: 'Courtyards',
    text: 'Fountains, gardens and quiet corners between the historic buildings.',
    reverse: true,
  },
] as const

export function AmenitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Amenities"
        title="Wellness, dining and thoughtful service"
        lede="Every amenity shown here is documented on the business's Google Maps listing — from the outdoor pool and spa to free breakfast, free parking and the airport shuttle."
        image={photos.poolDusk}
        objectPosition="object-[50%_60%]"
      />

      {/* Amenity groups */}
      <section className="relative bg-cream py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <SectionIntro
              eyebrow="At a glance"
              title="What the listing documents"
              lede="Grouped for easy scanning. Availability of individual amenities may vary; the inn's team can confirm details when you call."
            />
          </Reveal>

          <div className="mt-16 space-y-16">
            {groupOrder.map((group, groupIndex) => (
              <Reveal key={group} delay={groupIndex * 0.06}>
                <div>
                  <div className="flex items-center gap-4">
                    <h3 className="text-[11px] font-semibold tracking-[0.3em] text-turq-700 uppercase">
                      {amenityGroups[group]}
                    </h3>
                    <span className="rule-gradient h-px flex-1" aria-hidden="true" />
                  </div>
                  <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {amenities
                      .filter((a) => a.group === group)
                      .map((amenity) => (
                        <li
                          key={amenity.id}
                          className="group flex items-center gap-4 rounded-2xl border border-clay-200/70 bg-white/60 px-5 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-turq-600/40 hover:shadow-[0_18px_40px_-24px_rgba(36,24,18,0.35)]"
                        >
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sand text-clay-700 transition-colors duration-300 group-hover:bg-turq-600 group-hover:text-cream">
                            <AmenityIcon name={amenity.icon} className="h-5 w-5" />
                          </span>
                          <span className="text-[14px] font-medium text-ink/85">
                            {amenity.label}
                          </span>
                        </li>
                      ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <p className="mt-14 max-w-2xl text-[13px] leading-7 text-ink/55">
              Amenities are reproduced from the business's Google Maps listing. This
              website does not add, assume or imply any amenity beyond what the listing
              publishes.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Photo interludes */}
      {interludes.map((item, index) => (
        <section
          key={item.photo.src}
          className={`relative overflow-hidden ${index % 2 === 0 ? 'bg-sand' : 'bg-ink'}`}
        >
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
            <div
              className={`grid items-center gap-12 lg:grid-cols-2 ${
                item.reverse ? 'lg:[&>figure]:order-last' : ''
              }`}
            >
              <Reveal>
                <figure>
                  <div className="overflow-hidden rounded-[2rem] shadow-[0_40px_90px_-40px_rgba(36,24,18,0.5)]">
                    <img
                      src={item.photo.src}
                      alt={item.photo.alt}
                      className="h-[24rem] w-full object-cover sm:h-[30rem]"
                      loading="lazy"
                    />
                  </div>
                </figure>
              </Reveal>
              <Reveal delay={0.12}>
                <div className="max-w-md">
                  <p
                    className={`flex items-center gap-3 text-[11px] font-semibold tracking-[0.3em] uppercase ${
                      index % 2 === 0 ? 'text-turq-700' : 'text-turq-300'
                    }`}
                  >
                    <span
                      className={`h-px w-8 ${index % 2 === 0 ? 'bg-turq-600/60' : 'bg-turq-400/70'}`}
                      aria-hidden="true"
                    />
                    {item.kicker}
                  </p>
                  <p
                    className={`mt-6 font-display text-[clamp(1.75rem,3.4vw,2.5rem)] leading-[1.2] ${
                      index % 2 === 0 ? 'text-ink' : 'text-cream'
                    }`}
                  >
                    {item.text}
                  </p>
                  <p
                    className={`mt-6 text-[15px] leading-8 ${
                      index % 2 === 0 ? 'text-ink/65' : 'text-cream/70'
                    }`}
                  >
                    {item.photo.caption}
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      ))}

      <CtaBand />
    </>
  )
}
