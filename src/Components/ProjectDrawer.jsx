import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useLenis } from 'lenis/react'
import BrandMark from './BrandMark'
import { useSectionReveal } from '../hooks/useSectionReveal'

const scopes = [
  'Digital Experience / Website',
  'Custom Software / SaaS',
  'Business Systems & Automation',
  'Intelligent Systems',
]

const ProjectDrawer = ({ open, onClose }) => {
  const panelRef = useRef(null)
  const backdropRef = useRef(null)
  const [selectedScope, setSelectedScope] = useState(scopes[0])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [brief, setBrief] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (!open) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        backdropRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: 'power2.out' }
      )
      gsap.fromTo(
        panelRef.current,
        { xPercent: 100 },
        { xPercent: 0, duration: 0.5, ease: 'power4.out' }
      )
    })

    return () => ctx.revert()
  }, [open])

  if (!open) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const mailtoHref = `mailto:hello@interfacelabs.in?subject=${encodeURIComponent(
    `Project Inquiry — ${selectedScope}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nFocus: ${selectedScope}\n\nNotes:\n${brief}`
  )}`

  return (
    <div
      ref={backdropRef}
      className="fixed inset-0 z-[80] flex justify-end bg-[#111111]/55 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Start a Project with Interface Labs"
    >
      <div
        ref={panelRef}
        className="relative h-full w-full max-w-lg bg-white text-[#111111] p-6 sm:p-10 overflow-y-auto flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div className="flex items-center justify-between border-b border-[#111111]/10 pb-5">
            <div className="flex items-center gap-3">
              <BrandMark variant="dark" className="h-5 w-auto" />
              <span className="font-display text-sm font-semibold tracking-tight">
                Interface Labs
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="text-sm font-medium text-[#6E6E73] hover:text-[#111111] transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>

          {submitted ? (
            <div className="py-16 space-y-6">
              <p className="text-xs font-medium tracking-[0.08em] uppercase text-[#DB1A1A]">
                Ready to send
              </p>
              <h3 className="font-display text-3xl font-semibold tracking-[-0.03em]">
                Your project note is ready.
              </h3>
              <p className="text-sm sm:text-base text-[#52525B] leading-relaxed">
                Open your email app below to send your note for{' '}
                <strong className="text-[#111111]">{selectedScope}</strong>, or reach us directly at{' '}
                <span className="text-[#DB1A1A] font-medium">hello@interfacelabs.in</span>.
              </p>

              <div className="flex flex-nowrap items-center gap-3 pt-2">
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-2 rounded-full bg-[#DB1A1A] px-5 py-3 sm:px-6 sm:py-3.5 text-[13px] sm:text-sm font-medium text-white hover:bg-[#111111] transition-colors whitespace-nowrap"
                >
                  <span>Open Email Draft ↗</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="rounded-full border border-[#111111]/20 px-5 py-3 sm:py-3.5 text-[13px] sm:text-sm font-medium hover:border-[#111111] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Edit
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              <div>
                <h3 className="font-display text-3xl font-semibold tracking-[-0.03em]">
                  Start a conversation.
                </h3>
                <p className="mt-2 text-sm text-[#52525B]">
                  Tell us what you are looking to build and we will take it from there.
                </p>
              </div>

              <div>
                <label className="text-xs font-medium text-[#6E6E73] block mb-2.5">
                  What are we working on?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {scopes.map((scope) => (
                    <button
                      type="button"
                      key={scope}
                      onClick={() => setSelectedScope(scope)}
                      className={`text-left px-3.5 py-2.5 text-xs font-medium border transition-colors cursor-pointer ${
                        selectedScope === scope
                          ? 'border-[#DB1A1A] bg-[#DB1A1A] text-white'
                          : 'border-[#111111]/12 bg-white text-[#111111] hover:border-[#111111]'
                      }`}
                    >
                      {scope}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-[#6E6E73] block mb-1.5">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full border border-[#111111]/15 bg-white px-3.5 py-2.5 text-sm focus:border-[#DB1A1A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#6E6E73] block mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full border border-[#111111]/15 bg-white px-3.5 py-2.5 text-sm focus:border-[#DB1A1A] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-[#6E6E73] block mb-1.5">
                  About the project
                </label>
                <textarea
                  rows={4}
                  required
                  value={brief}
                  onChange={(e) => setBrief(e.target.value)}
                  placeholder="A quick overview of your goals or challenge..."
                  className="w-full border border-[#111111]/15 bg-white px-3.5 py-2.5 text-sm focus:border-[#DB1A1A] focus:outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#111111] py-4 text-sm font-medium text-white hover:bg-[#DB1A1A] transition-colors duration-250 cursor-pointer"
              >
                Continue ↗
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

export const Footer = () => {
  const footerRef = useRef(null)
  const lenis = useLenis()

  useSectionReveal(footerRef, '[data-footer-reveal]', { y: 20, stagger: 0.08 })

  const scrollTo = (target) => {
    if (lenis) {
      lenis.scrollTo(target, { offset: -64, duration: 1.2 })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <footer
      ref={footerRef}
      className="w-full bg-[#111111] text-white pt-14 pb-10 sm:pt-20 sm:pb-12 px-5 sm:px-10 lg:px-14"
    >
      <div className="mx-auto max-w-[1380px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 pb-12 sm:pb-16 border-b border-white/12">
          <div className="lg:col-span-5 space-y-4 sm:space-y-5" data-footer-reveal>
            <div className="flex items-center gap-3">
              <BrandMark variant="light" className="h-6 w-auto" />
              <span className="font-display text-lg font-semibold tracking-[-0.025em]">
                Interface Labs
              </span>
            </div>

            <p className="max-w-sm text-sm leading-relaxed text-white/60">
              An independent digital studio combining strategy, design, and engineering to build
              meaningful digital experiences and systems.
            </p>

            <p className="font-display text-base sm:text-lg font-medium text-white pt-1 sm:pt-2">
              Independent thinking. Thoughtful design.{' '}
              <span className="text-[#DB1A1A]">Meaningful technology.</span>
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div data-footer-reveal>
              <p className="text-xs font-medium text-white/40 mb-3 sm:mb-4">Navigation</p>
              <ul className="space-y-2.5 text-sm text-white/80">
                {[
                  ['Capabilities', '#capabilities'],
                  ['Work', '#work'],
                  ['Studio', '#manifesto'],
                  ['Approach', '#approach'],
                ].map(([label, href]) => (
                  <li key={href}>
                    <button
                      type="button"
                      onClick={() => scrollTo(href)}
                      className="hover:text-[#DB1A1A] transition-colors cursor-pointer"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div data-footer-reveal>
              <p className="text-xs font-medium text-white/40 mb-3 sm:mb-4">Contact</p>
              <ul className="space-y-2.5 text-sm text-white/80">
                <li>
                  <a
                    href="mailto:hello@interfacelabs.in"
                    className="hover:text-[#DB1A1A] transition-colors break-all sm:break-normal"
                  >
                    hello@interfacelabs.in
                  </a>
                </li>
              </ul>
            </div>

            <div data-footer-reveal>
              <p className="text-xs font-medium text-white/40 mb-3 sm:mb-4">Social</p>
              <ul className="space-y-2.5 text-sm text-white/80">
                <li>
                  <a href="#work" className="hover:text-[#DB1A1A] transition-colors">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href="#work" className="hover:text-[#DB1A1A] transition-colors">
                    GitHub
                  </a>
                </li>
                <li>
                  <a href="#work" className="hover:text-[#DB1A1A] transition-colors">
                    X / Twitter
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/45">
          <span>&copy; 2026 Interface Labs. All rights reserved.</span>

          <button
            type="button"
            onClick={() => scrollTo('#top')}
            className="group inline-flex items-center gap-2 text-white/75 hover:text-[#DB1A1A] transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <span className="transition-transform duration-300 group-hover:-translate-y-0.5">↑</span>
          </button>
        </div>
      </div>
    </footer>
  )
}

export default ProjectDrawer
