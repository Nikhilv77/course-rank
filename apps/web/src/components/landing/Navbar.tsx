import { AnimatePresence, motion, type Variants } from 'framer-motion'
import { useEffect, useState } from 'react'

const navLinks = [
  { label: 'Discover', href: '#discover' },
  { label: 'Rankings', href: '#rankings' },
  { label: 'Compare ROI', href: '#compare' },
  { label: 'Career Paths', href: '#career-paths' },
  { label: 'Outcomes', href: '#outcomes' },
]

function CareerLaneLogo() {
  return (
    <a
      href="/"
      aria-label="CareerLane home"
      className="group rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-500"
    >
      <span className="flex items-center gap-1">
        <img
          src="/logo/careerlane-logo.png"
          alt=""
          className="size-12 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
        <span className="text-[1.45rem] font-black leading-none tracking-[-0.06em]">
          <span className="bg-[linear-gradient(135deg,#A855F7_0%,#9333EA_46%,#6D28D9_100%)] bg-clip-text text-transparent">
            Career
          </span>
          <span className="text-slate-950">Lane</span>
        </span>
      </span>
    </a>
  )
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden="true">
      {open ? (
        <path
          d="m7 7 10 10M17 7 7 17"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M5 8h14M5 16h14"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      )}
    </svg>
  )
}

function GradientButton({
  href,
  children,
  className = '',
  onClick,
}: {
  href: string
  children: React.ReactNode
  className?: string
  onClick?: () => void
}) {
  return (
    <a
      href={href}
      className={`group rounded-full bg-[linear-gradient(135deg,#C084FC_0%,#9333EA_46%,#6D28D9_100%)] p-[1.5px] shadow-[0_18px_42px_rgba(147,51,234,0.18)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_22px_52px_rgba(147,51,234,0.26)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-500 ${className}`}
      onClick={onClick}
    >
      <span className="block rounded-full bg-white px-5 py-2.5 text-center transition group-hover:bg-purple-50">
        <span className="bg-[linear-gradient(135deg,#A855F7_0%,#9333EA_46%,#6D28D9_100%)] bg-clip-text text-sm font-extrabold text-transparent">
          {children}
        </span>
      </span>
    </a>
  )
}

const easeOutExpo = [0.22, 1, 0.36, 1] as const

const mobileMenuVariants: Variants = {
  closed: {
    opacity: 0,
    height: 0,
    y: -8,
  },
  open: {
    opacity: 1,
    height: 'auto',
    y: 0,
    transition: {
      height: { duration: 0.34, ease: easeOutExpo },
      opacity: { duration: 0.18, ease: easeOutExpo },
      y: { duration: 0.26, ease: easeOutExpo },
      staggerChildren: 0.045,
      delayChildren: 0.06,
    },
  },
}

const mobileItemVariants: Variants = {
  closed: {
    opacity: 0,
    y: -6,
  },
  open: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.22, ease: easeOutExpo },
  },
}

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(
    () => typeof window !== 'undefined' && window.scrollY > 12,
  )

  useEffect(() => {
    let scrollFrame: number | null = null
    let wasScrolled = window.scrollY > 12

    const updateScrollState = () => {
      if (scrollFrame !== null) return

      scrollFrame = window.requestAnimationFrame(() => {
        scrollFrame = null

        const nextScrolled = window.scrollY > 12
        if (nextScrolled === wasScrolled) return

        wasScrolled = nextScrolled
        setIsScrolled(nextScrolled)
      })
    }

    window.addEventListener('scroll', updateScrollState, { passive: true })

    return () => {
      window.removeEventListener('scroll', updateScrollState)
      if (scrollFrame !== null) {
        window.cancelAnimationFrame(scrollFrame)
      }
    }
  }, [])

  const showSurface = isScrolled || isOpen

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-4 sm:px-6 lg:px-8">
      <nav
        className={`mx-auto max-w-[1480px] rounded-[1.65rem] px-4 py-3 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 sm:px-6 ${
          showSurface
            ? 'border border-purple-100/80 bg-white/86 shadow-[0_22px_80px_rgba(88,28,135,0.10)] backdrop-blur-2xl'
            : 'border border-transparent bg-transparent shadow-none backdrop-blur-none'
        }`}
      >
        <div className="flex items-center justify-between gap-6">
          <CareerLaneLogo />

          <ul className="hidden items-center gap-8 xl:flex">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="group relative inline-flex py-2 text-sm font-bold text-slate-600 transition-colors duration-200 hover:text-purple-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-500"
                >
                  {link.label}
                  <span className="absolute -bottom-0.5 left-0 h-0.5 w-full scale-x-0 rounded-full bg-[linear-gradient(135deg,#C084FC_0%,#9333EA_46%,#6D28D9_100%)] transition-transform duration-300 group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-3 xl:flex">
            <a
              href="/login"
              className="rounded-full px-4 py-2.5 text-sm font-extrabold text-slate-600 transition duration-200 hover:text-purple-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-500"
            >
              Sign in
            </a>
            <GradientButton href="/login">Get Started</GradientButton>
          </div>

          <button
            type="button"
            className="grid size-10 place-items-center rounded-full border border-purple-200 bg-white/80 text-purple-800 transition hover:border-purple-300 hover:bg-purple-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-500 xl:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
            onClick={() => setIsOpen((open) => !open)}
          >
            <MenuIcon open={isOpen} />
          </button>
        </div>

        <AnimatePresence initial={false}>
          {isOpen ? (
            <motion.div
              key="mobile-menu"
              className="overflow-hidden xl:hidden"
              initial="closed"
              animate="open"
              exit="closed"
              variants={mobileMenuVariants}
              transition={{
                height: { duration: 0.24, ease: 'easeInOut' },
                opacity: { duration: 0.16, ease: 'easeIn' },
                y: { duration: 0.2, ease: 'easeIn' },
              }}
            >
              <div className="mt-4 grid gap-1 border-t border-purple-100 pt-4">
                {navLinks.map((link) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    className="group flex items-center justify-between rounded-2xl px-3 py-3 text-sm font-bold text-slate-700 transition hover:bg-purple-50 hover:text-purple-700"
                    onClick={() => setIsOpen(false)}
                    variants={mobileItemVariants}
                  >
                    {link.label}
                    <span className="h-1.5 w-1.5 rounded-full bg-purple-300 opacity-0 transition group-hover:opacity-100" />
                  </motion.a>
                ))}
                <motion.div className="mt-3 grid gap-2 sm:grid-cols-2" variants={mobileItemVariants}>
                  <a
                    href="/login"
                    className="rounded-2xl border border-purple-200 bg-purple-50 px-4 py-3 text-center text-sm font-extrabold text-purple-700 transition hover:bg-purple-100"
                    onClick={() => setIsOpen(false)}
                  >
                    Sign in
                  </a>
                  <GradientButton
                    href="/login"
                    className="rounded-2xl p-[1.5px] shadow-lg shadow-purple-600/10"
                    onClick={() => setIsOpen(false)}
                  >
                    Get Started
                  </GradientButton>
                </motion.div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </nav>
    </header>
  )
}

export default Navbar
