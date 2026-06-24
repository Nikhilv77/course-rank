import { motion } from 'framer-motion'
import dashboardImage from '../../assets/dashboard.png'
import rankingsImage from '../../assets/rankings.png'

const insightCards = [
  { value: '92%', label: 'Personal fit', position: 'left-2 top-[18%] lg:-left-5' },
  { value: '7 mo', label: 'Payback view', position: 'right-2 top-[7%] lg:-right-4' },
  { value: 'Low', label: 'Course risk', position: 'bottom-[8%] left-[7%]' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" className="size-4" fill="none" aria-hidden="true">
      <path
        d="M5 10h10m0 0-4-4m4 4-4 4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function HeroButton({
  href,
  children,
  variant = 'primary',
}: {
  href: string
  children: React.ReactNode
  variant?: 'primary' | 'secondary'
}) {
  if (variant === 'secondary') {
    return (
      <a
        href={href}
        className="inline-flex w-full items-center justify-center rounded-full border border-purple-100 bg-white/78 px-6 py-3.5 text-sm font-black text-slate-800 shadow-[0_14px_36px_rgba(88,28,135,0.06)] transition duration-300 hover:-translate-y-0.5 hover:border-purple-200 hover:bg-purple-50 hover:text-purple-700 sm:w-auto"
      >
        {children}
      </a>
    )
  }

  return (
    <a
      href={href}
      className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#C084FC_0%,#9333EA_46%,#6D28D9_100%)] px-7 py-3.5 text-sm font-black shadow-[0_24px_54px_rgba(147,51,234,0.30)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_30px_68px_rgba(147,51,234,0.38)] sm:w-auto"
    >
      <span className="text-[#fbf7ff] transition-colors duration-300 group-hover:text-white">
        {children}
      </span>
      <span className="text-[#fbf7ff] transition duration-300 group-hover:translate-x-1 group-hover:text-white">
        <ArrowIcon />
      </span>
    </a>
  )
}

function FloatingInsight({
  value,
  label,
  position,
}: {
  value: string
  label: string
  position: string
}) {
  return (
    <motion.div
      className={`absolute z-20 hidden rounded-[1.2rem] border border-purple-100/80 bg-white/92 px-4 py-3 shadow-[0_18px_44px_rgba(88,28,135,0.12)] will-change-transform md:block ${position}`}
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 5.8, ease: 'easeInOut', repeat: Infinity }}
    >
      <p className="text-xl font-black tracking-[-0.05em] text-slate-950">{value}</p>
      <p className="mt-1 text-[0.68rem] font-extrabold uppercase tracking-[0.11em] text-purple-400">
        {label}
      </p>
    </motion.div>
  )
}

function ProductPreview() {
  return (
    <motion.div
      className="relative mx-auto order-1 w-full max-w-[560px] sm:max-w-[680px] lg:order-2 lg:mt-0 lg:max-w-none"
      initial={{ opacity: 0, x: 34, scale: 0.97 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.22 }}
    >
      <div className="absolute -inset-4 rounded-[3.5rem] bg-[radial-gradient(circle_at_50%_38%,rgba(147,51,234,0.14),transparent_42%),radial-gradient(circle_at_75%_72%,rgba(192,132,252,0.14),transparent_36%)] blur-xl sm:-inset-8" />
      <div className="absolute left-[10%] top-[4%] hidden h-52 w-52 rounded-full bg-purple-200/30 blur-2xl sm:block" />
      <div className="absolute bottom-[10%] right-[8%] hidden h-64 w-64 rounded-full bg-fuchsia-100/35 blur-2xl sm:block" />

      <motion.div
        className="relative aspect-[0.84] will-change-transform sm:aspect-[1.02] lg:aspect-[1.08] xl:aspect-[1.18]"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 7.5, ease: 'easeInOut', repeat: Infinity }}
      >
        <motion.div
          className="absolute left-1/2 top-[4%] w-[94%] -translate-x-1/2 overflow-hidden rounded-[1.25rem] border border-white/80 bg-white shadow-[0_28px_80px_rgba(54,34,91,0.16)] ring-1 ring-purple-100/70 sm:left-0 sm:w-[88%] sm:translate-x-0 sm:rounded-[1.55rem] sm:shadow-[0_34px_110px_rgba(54,34,91,0.18)]"
          whileHover={{ y: -4, rotate: -0.5 }}
          transition={{ type: 'spring', stiffness: 180, damping: 18 }}
        >
          <img
            src={dashboardImage}
            alt="CareerLane career overview dashboard"
            className="block w-full object-cover"
            decoding="async"
            fetchPriority="high"
          />
        </motion.div>

        <motion.div
          className="absolute bottom-[4%] right-1/2 w-[82%] translate-x-1/2 overflow-hidden rounded-[1.15rem] border border-white/90 bg-white shadow-[0_24px_70px_rgba(54,34,91,0.18)] ring-1 ring-purple-100/80 sm:bottom-[2%] sm:right-0 sm:w-[70%] sm:translate-x-0 sm:rounded-[1.35rem] sm:shadow-[0_30px_90px_rgba(54,34,91,0.20)]"
          initial={{ opacity: 0, y: 34, rotate: 2 }}
          animate={{ opacity: 1, y: 0, rotate: 1.2 }}
          transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1], delay: 0.42 }}
          whileHover={{ y: -6, rotate: 0 }}
        >
          <img
            src={rankingsImage}
            alt="CareerLane career path rankings dashboard"
            className="block w-full object-cover"
            decoding="async"
          />
        </motion.div>

        {insightCards.map((card) => (
          <FloatingInsight
            key={card.label}
            value={card.value}
            label={card.label}
            position={card.position}
          />
        ))}

        <motion.div
          className="absolute -right-1 bottom-[30%] hidden rounded-full border border-purple-100 bg-white/92 px-4 py-2 text-xs font-black text-purple-700 shadow-[0_14px_34px_rgba(88,28,135,0.10)] will-change-transform lg:flex"
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 6.2, ease: 'easeInOut', repeat: Infinity, delay: 0.5 }}
        >
          Ranked for your profile
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden px-4 pb-8 pt-24 sm:px-6 sm:pb-10 sm:pt-28 lg:px-8 lg:pb-14 lg:pt-28 xl:pt-32">
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(180deg,#ffffff_0%,#fdfaff_48%,#ffffff_100%)]" />
      <div className="absolute left-[-12rem] top-[-12rem] -z-10 h-[34rem] w-[34rem] rounded-full bg-purple-100/50 blur-2xl" />
      <div className="absolute right-[-10rem] top-[7rem] -z-10 hidden h-[32rem] w-[32rem] rounded-full bg-fuchsia-100/35 blur-2xl md:block" />
      <div className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-purple-200 to-transparent" />

      <div className="mx-auto grid max-w-[1480px] items-center gap-6 lg:grid-cols-[0.74fr_1.26fr] lg:gap-12 xl:gap-16">
        <motion.div
          className="order-2 mx-auto max-w-[42rem] text-center lg:order-1 lg:mx-0 lg:text-left"
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.09 }}
        >
          <motion.h1
            variants={fadeUp}
            transition={{ duration: 0.74, ease: [0.22, 1, 0.36, 1] }}
            className="text-[2.55rem] font-black leading-[0.98] tracking-[-0.06em] text-slate-950 sm:text-[3.8rem] lg:text-[3.85rem] xl:text-[4.55rem]"
          >
            Don&apos;t choose a course{' '}
            <span className="bg-[linear-gradient(135deg,#A855F7_0%,#9333EA_46%,#6D28D9_100%)] bg-clip-text text-transparent">
              blindly.
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-5 max-w-[36rem] text-base font-semibold leading-7 text-slate-600 sm:text-lg sm:leading-8 lg:mx-0"
          >
            CareerLane compares courses, bootcamps, certifications, and career
            paths using ROI, demand, proof, risk, and your personal fit before
            you spend your money.
          </motion.p>

          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.66, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start"
          >
            <HeroButton href="/login">Get My Career Report</HeroButton>
            <HeroButton href="#rankings" variant="secondary">
              Compare Courses
            </HeroButton>
          </motion.div>
        </motion.div>

        <ProductPreview />
      </div>
    </section>
  )
}

export default HeroSection
