import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { SITE_NAME, TELUGU_NAME, navLinks } from '../../lib/site'
import Cta from '../ui/Cta'

/** One navigation bar at every size: in a single row on desktop, a swipeable second row below it. */
function Links({ id, className }) {
  const list = useRef(null)
  const { pathname } = useLocation()

  // Keep the current page's tab visible in the swipeable row.
  useEffect(() => {
    const box = list.current
    const active = box.querySelector('[aria-current="page"]')
    if (active) box.scrollTo({ left: active.offsetLeft - box.clientWidth / 2 + active.clientWidth / 2, behavior: 'smooth' })
  }, [pathname])

  return (
    <ul ref={list} className={`no-bar relative flex items-center overflow-x-auto ${className}`}>
      {navLinks.map(({ to, label }) => (
        <li key={to} className="shrink-0">
          <NavLink to={to} end={to === '/'} className={({ isActive }) => `relative block rounded-full px-3 py-2 text-[13px] font-semibold transition-colors ${isActive ? 'text-white' : 'text-[#2a2030] hover:text-azure'}`}>
            {({ isActive }) => (
              <>
                {isActive && <motion.span layoutId={id} className="absolute inset-0 rounded-full bg-plum" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                <span className="relative">{label}</span>
              </>
            )}
          </NavLink>
        </li>
      ))}
    </ul>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b bg-white/90 backdrop-blur-md transition-shadow ${scrolled ? 'border-plum/10 shadow-soft' : 'border-transparent'}`}>
      <div className="wrap flex h-16 items-center justify-between gap-3 lg:h-[72px]">
        <Link to="/" aria-label={`${SITE_NAME}, home`} className="flex min-w-0 items-center gap-2.5">
          <img src="/images/brand/logo.webp" alt="" width="256" height="256" className="size-11 shrink-0" />
          <span className="min-w-0 leading-tight lg:hidden xl:block">
            <span className="block text-[13px] font-extrabold text-plum">Columbus Telangana Association</span>
            <span className="block truncate font-telugu text-[11px] text-azure">{TELUGU_NAME}</span>
          </span>
        </Link>
        <nav aria-label="Main" className="hidden lg:block">
          <Links id="nav-desktop" />
        </nav>
        <div className="hidden shrink-0 sm:block">
          <Cta to="/join#apply" tone="solid" className="!min-h-11 !px-5">Join CTA</Cta>
        </div>
      </div>
      <nav aria-label="Main, compact" className="border-t border-plum/10 lg:hidden">
        <Links id="nav-compact" className="py-1.5 pl-2 pr-10 sm:pl-7 [mask-image:linear-gradient(90deg,#000_88%,transparent)] md:justify-center md:pr-2 md:[mask-image:none]" />
      </nav>
    </header>
  )
}
