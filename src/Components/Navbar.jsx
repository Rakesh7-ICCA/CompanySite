import { useEffect, useState } from 'react'
import { useLenis } from 'lenis/react'
import BrandMark from './BrandMark'

const navItems = [
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Work', href: '#work' },
  { label: 'Studio', href: '#manifesto' },
]

const Navbar = ({ onOpenInquiry }) => {
  const lenis = useLenis()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (href) => {
    setMenuOpen(false)
    if (lenis) {
      lenis.scrollTo(href, { offset: -64, duration: 1.1 })
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          menuOpen
            ? 'bg-[#111111] py-5 text-white'
            : scrolled
            ? 'bg-white/95 backdrop-blur-sm border-b border-[#111111]/8 py-4'
            : 'bg-transparent py-5 sm:py-6'
        }`}
      >
        <div className="mx-auto flex max-w-[1380px] items-center justify-between px-5 sm:px-10 lg:px-14">
          {/* Left: Custom Mark + Wordmark */}
          <button
            type="button"
            onClick={() => scrollTo('#top')}
            className="group flex items-center gap-2.5 sm:gap-3 text-left cursor-pointer"
          >
            <BrandMark
              variant={menuOpen ? 'light' : 'dark'}
              className="h-6 w-auto transition-transform duration-300 group-hover:scale-95"
            />
            <span
              className={`font-display text-[16px] sm:text-[17px] md:text-2xl font-semibold md:leading-tight tracking-[-0.025em] transition-colors ${
                menuOpen ? 'text-white' : 'text-[#111111]'
              }`}
            >
              Interface <br /> Labs
            </span>
          </button>

          {/* Right: Links + Primary CTA */}
          <div className="hidden md:flex items-center gap-7 lg:gap-12">
            <nav className="flex items-center gap-6 lg:gap-9" aria-label="Primary Navigation">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => scrollTo(item.href)}
                  className="group relative py-1 text-[14px] font-medium tracking-[-0.01em] text-[#111111]/80 hover:text-[#111111] transition-colors cursor-pointer"
                >
                  <span>{item.label}</span>
                  <span className="absolute left-0 -bottom-0.5 h-[1.5px] w-0 bg-[#DB1A1A] transition-all duration-300 ease-out group-hover:w-full" />
                </button>
              ))}
            </nav>

            <span className="h-4 w-[1px] bg-[#111111]/12" aria-hidden="true" />

            <button
              type="button"
              onClick={onOpenInquiry}
              className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-5 py-2.5 text-[13px] font-medium tracking-[-0.01em] text-white hover:bg-[#DB1A1A] transition-colors duration-250 cursor-pointer whitespace-nowrap"
            >
              <span>Start a Project</span>
            </button>
          </div>

          {/* Mobile Trigger */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className={`md:hidden inline-flex items-center gap-2.5 text-sm font-medium cursor-pointer transition-colors ${
              menuOpen ? 'text-white' : 'text-[#111111]'
            }`}
          >
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
            <span
              className={`h-2 w-2 rounded-full transition-colors ${
                menuOpen ? 'bg-[#DB1A1A]' : 'bg-[#111111]'
              }`}
            />
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Menu */}
      <div
        className={`fixed inset-0 z-40 bg-[#111111] text-white transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden flex flex-col justify-between px-5 sm:px-6 pt-24 pb-8 overflow-y-auto ${
          menuOpen
            ? 'opacity-100 pointer-events-auto translate-y-0'
            : 'opacity-0 pointer-events-none -translate-y-4'
        }`}
      >
        <nav className="divide-y divide-white/12 border-y border-white/12 mt-2">
          {navItems.map((item) => (
            <button
              key={item.href}
              type="button"
              onClick={() => scrollTo(item.href)}
              className="flex w-full items-center justify-between py-5 text-left cursor-pointer group"
            >
              <span className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.03em] group-hover:text-[#DB1A1A] transition-colors">
                {item.label}
              </span>
              <span className="text-white/40 group-hover:text-[#DB1A1A] transition-colors">↗</span>
            </button>
          ))}
        </nav>

        <div className="pt-8 space-y-4">
          <p className="text-xs text-white/45">
            Independent thinking. Thoughtful design. Meaningful technology.
          </p>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false)
              onOpenInquiry()
            }}
            className="w-full rounded-full bg-[#DB1A1A] py-4 text-center font-display text-base font-medium text-white cursor-pointer"
          >
            Start a Project
          </button>
        </div>
      </div>
    </>
  )
}

export default Navbar
