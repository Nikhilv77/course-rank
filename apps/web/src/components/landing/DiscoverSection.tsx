import { motion } from 'framer-motion'
import discoverVisual from '../../assets/discover-clarity-map-v2.jpg'

const profileInputs = [
  'Final-year student',
  'Basic JavaScript',
  'Rs.80k budget',
  '8 hrs/week',
  'Online preferred',
  'Job in 6 months',
]

function SparkIcon() {
  return (
    <svg viewBox="0 0 20 20" className="size-4" fill="none" aria-hidden="true">
      <path d="m10 2.8 1.35 4.05 4.05 1.35-4.05 1.35L10 13.6 8.65 9.55 4.6 8.2l4.05-1.35z" fill="currentColor" />
      <path d="m15.4 12.6.6 1.8 1.8.6-1.8.6-.6 1.8-.6-1.8-1.8-.6 1.8-.6z" fill="currentColor" opacity=".65" />
    </svg>
  )
}

function DiscoverSection() {
  return (
    <section id="discover" className="relative overflow-hidden px-4 pb-8 pt-6 sm:px-6 sm:pb-10 sm:pt-8 lg:px-8 lg:pb-14 lg:pt-8">
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(180deg,#ffffff,#fbf8ff_52%,#ffffff)]" />
      <div className="absolute left-[-10rem] top-16 -z-10 h-72 w-72 rounded-full bg-purple-100/36 blur-2xl" />

      <div className="mx-auto grid max-w-[1480px] gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white/90 px-3 py-2 text-xs font-black uppercase tracking-[0.14em] text-purple-700 shadow-sm">
            <span className="grid size-6 place-items-center rounded-full bg-purple-100">
              <SparkIcon />
            </span>
            Start with your story
          </div>

          <h2 className="mt-5 max-w-3xl text-4xl font-black leading-[1] tracking-[-0.065em] text-slate-950 sm:mt-6 sm:text-6xl">
            Career clarity begins before the{' '}
            <span className="bg-[linear-gradient(135deg,#A855F7,#9333EA_48%,#6D28D9)] bg-clip-text text-transparent">
              course list.
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-base font-semibold leading-7 text-slate-600 sm:text-lg sm:leading-8">
            CareerLane first understands your background, budget, goals, time,
            and preferred learning style. Then it narrows the world of courses
            into paths that actually fit your life.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {['No pressure calls', 'No blind course picks', 'No one-size-fits-all path'].map((item) => (
              <span key={item} className="rounded-full border border-purple-100 bg-white px-4 py-2 text-sm font-black text-slate-600 shadow-sm">
                {item}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="relative"
          initial={{ opacity: 0, x: 28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <figure className="relative overflow-hidden rounded-[2rem] border border-purple-100 bg-[#fbf8ff] shadow-[0_20px_60px_rgba(88,28,135,0.08)]">
            <img
              src={discoverVisual}
              alt="CareerLane filtering profile inputs into clear learning paths while risky course options fall away"
              className="block aspect-[3/2] w-full object-contain"
              loading="lazy"
              decoding="async"
            />

            <div className="absolute inset-x-4 bottom-4 hidden rounded-[1.35rem] border border-white/70 bg-white/90 p-4 shadow-[0_16px_42px_rgba(88,28,135,0.12)] sm:block">
              <p className="text-xs font-black uppercase tracking-[0.14em] text-purple-500">
                First useful output
              </p>
              <p className="mt-1 text-lg font-black tracking-[-0.045em] text-slate-950">
                From course chaos to a short, personal path map.
              </p>
            </div>
          </figure>

          <div className="mt-3 rounded-[1.2rem] border border-purple-100 bg-white/80 p-3 sm:hidden">
            <p className="text-[0.68rem] font-black uppercase tracking-[0.14em] text-purple-500">
              First useful output
            </p>
            <p className="mt-1 text-sm font-black leading-5 text-slate-950">
              From course chaos to a short, personal path map.
            </p>
          </div>

          <div className="mt-4 flex flex-wrap justify-center gap-2 lg:justify-start">
            {profileInputs.slice(0, 4).map((input, index) => (
              <motion.span
                key={input}
                className="rounded-full bg-white px-4 py-2 text-sm font-black text-purple-700 shadow-sm ring-1 ring-purple-100"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
              >
                {input}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default DiscoverSection
