import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Menu, Phone, X } from 'lucide-react'
import { business } from '../data/inn'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/accommodations', label: 'Accommodations' },
  { to: '/amenities', label: 'Amenities' },
  { to: '/visit', label: 'Visit' },
] as const

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const reduce = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  // Prevent background scroll while the menu is open.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const solid = scrolled || menuOpen

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-2.5 focus:text-sm focus:text-cream"
      >
        Skip to content
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          solid
            ? 'bg-cream/95 shadow-[0_1px_0_0_rgba(36,24,18,0.08)] backdrop-blur-md'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 sm:px-8 lg:px-10">
          <Link
            to="/"
            aria-label={`${business.name} — home`}
            className={`font-display text-[15px] leading-tight tracking-[0.12em] uppercase transition-colors duration-500 sm:text-[17px] ${
              solid ? 'text-clay-800' : 'text-cream'
            }`}
          >
            <span className="block">The Inn of</span>
            <span className="block">The Five Graces</span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative text-[13px] font-medium tracking-[0.18em] uppercase transition-colors duration-300 ${
                    solid
                      ? isActive
                        ? 'text-clay-700'
                        : 'text-ink/70 hover:text-clay-700'
                      : isActive
                        ? 'text-turq-300'
                        : 'text-cream/85 hover:text-cream'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    <motion.span
                      layoutId={reduce ? undefined : 'nav-underline'}
                      className="absolute -bottom-2 left-0 h-px w-full bg-current"
                      initial={false}
                      animate={{ opacity: isActive ? 1 : 0, scaleX: isActive ? 1 : 0.4 }}
                      transition={{ duration: 0.35, ease: 'easeOut' }}
                    />
                  </>
                )}
              </NavLink>
            ))}
            <a
              href={business.phoneHref}
              className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-[12px] font-semibold tracking-[0.16em] uppercase transition-all duration-300 ${
                solid
                  ? 'border-clay-700 bg-clay-700 text-cream hover:bg-clay-800'
                  : 'border-cream/60 bg-cream/10 text-cream backdrop-blur-sm hover:bg-cream hover:text-clay-800'
              }`}
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              Reserve
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-300 lg:hidden ${
              solid
                ? 'border-ink/15 text-ink hover:bg-ink/5'
                : 'border-cream/40 text-cream hover:bg-cream/10'
            }`}
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col bg-clay-800 px-6 pb-10 pt-24 lg:hidden"
            initial={reduce ? undefined : { opacity: 0, y: -16 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.to}
                  initial={reduce ? undefined : { opacity: 0, x: -18 }}
                  animate={reduce ? undefined : { opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * index + 0.08, duration: 0.4, ease: 'easeOut' }}
                >
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `block border-b border-cream/12 py-4 font-display text-3xl tracking-wide transition-colors ${
                        isActive ? 'text-turq-300' : 'text-cream hover:text-turq-200'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <motion.div
              className="mt-auto space-y-4 pt-10"
              initial={reduce ? undefined : { opacity: 0, y: 18 }}
              animate={reduce ? undefined : { opacity: 1, y: 0 }}
              transition={{ delay: 0.32, duration: 0.45, ease: 'easeOut' }}
            >
              <a
                href={business.phoneHref}
                className="flex items-center justify-center gap-2.5 rounded-full bg-turq-500 px-6 py-4 text-sm font-semibold tracking-[0.18em] text-ink uppercase"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {business.phoneDisplay}
              </a>
              <p className="text-center text-xs leading-relaxed text-cream/60">
                {business.addressLine}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
