import { Link } from 'react-router-dom'
import { ExternalLink, MapPin, Phone } from 'lucide-react'
import { business } from '../data/inn'

const quickLinks = [
  { to: '/', label: 'Home' },
  { to: '/accommodations', label: 'Accommodations' },
  { to: '/amenities', label: 'Amenities' },
  { to: '/visit', label: 'Visit & Contact' },
] as const

export function Footer() {
  return (
    <footer className="grain relative overflow-hidden bg-ink text-cream">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <p className="font-display text-2xl leading-snug tracking-[0.12em] uppercase">
              The Inn of
              <br />
              The Five Graces
            </p>
            <p className="mt-5 max-w-sm text-sm leading-7 text-cream/70">
              A 5-star hotel made up of a collection of historic adobe and stone
              buildings in Santa Fe, New Mexico.
            </p>
            <div className="rule-gradient mt-7 h-px w-40" />
          </div>

          <nav aria-label="Footer">
            <h2 className="text-[11px] font-semibold tracking-[0.24em] text-turq-400 uppercase">
              Explore
            </h2>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-cream/75 transition-colors hover:text-cream"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-[11px] font-semibold tracking-[0.24em] text-turq-400 uppercase">
              Contact
            </h2>
            <ul className="mt-5 space-y-4 text-sm text-cream/75">
              <li>
                <a
                  href={business.phoneHref}
                  className="inline-flex items-start gap-2.5 transition-colors hover:text-cream"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-turq-400" aria-hidden="true" />
                  {business.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={business.directionsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2.5 transition-colors hover:text-cream"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-turq-400" aria-hidden="true" />
                  <span>
                    {business.addressLine}
                    <span className="mt-1 block text-[11px] tracking-[0.14em] text-cream/50 uppercase">
                      Get directions
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={business.websiteHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-cream"
                >
                  <ExternalLink className="h-4 w-4 shrink-0 text-turq-400" aria-hidden="true" />
                  {business.website}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-cream/10 pt-8">
          <p className="text-[11px] leading-relaxed text-cream/45">
            © {new Date().getFullYear()} KERIFEM DIGITAL VENTURES. This website is an
            independent concept created for private commercial demonstration. It is not
            affiliated with, endorsed by, or approved by {business.name}.
            Content is limited to information published on the business's Google Maps
            listing.
          </p>
        </div>
      </div>
    </footer>
  )
}
