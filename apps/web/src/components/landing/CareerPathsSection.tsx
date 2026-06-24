import { motion } from 'framer-motion'

const pathSteps = [
  {
    number: '01',
    title: 'Read your profile',
    text: 'Start with your background, budget, time, skills, and salary goal.',
    value: 'Profile scan',
    accent: 'from-purple-500 to-violet-700',
  },
  {
    number: '02',
    title: 'Score career fit',
    text: 'See which roles actually match your current starting point.',
    value: 'Fit score',
    accent: 'from-blue-500 to-indigo-600',
  },
  {
    number: '03',
    title: 'Compare route ROI',
    text: 'Check payback time, demand, proof quality, and course risk.',
    value: 'ROI route',
    accent: 'from-emerald-400 to-teal-600',
  },
  {
    number: '04',
    title: 'Choose the next move',
    text: 'Get the safer path, skill gaps, shortlist, and learning milestones.',
    value: 'Action plan',
    accent: 'from-orange-400 to-amber-500',
  },
]

const careerCards = [
  {
    title: 'Full Stack',
    fit: '92%',
    payback: '7 mo',
    confidence: 'High',
    time: '6–9 mo',
    tag: 'Best fit',
    accent: 'from-purple-500 to-violet-700',
  },
  {
    title: 'Data Analytics',
    fit: '89%',
    payback: '8 mo',
    confidence: 'Medium',
    time: '3–6 mo',
    tag: 'Fast path',
    accent: 'from-blue-500 to-indigo-600',
  },
  {
    title: 'UI/UX Design',
    fit: '84%',
    payback: '6 mo',
    confidence: 'Medium',
    time: '4–7 mo',
    tag: 'Portfolio path',
    accent: 'from-emerald-400 to-teal-600',
  },
]

function SparkIcon() {
  return (
    <svg viewBox="0 0 20 20" className="size-4" fill="none" aria-hidden="true">
      <path d="m10 2.8 1.35 4.05 4.05 1.35-4.05 1.35L10 13.6 8.65 9.55 4.6 8.2l4.05-1.35z" fill="currentColor" />
      <path d="m15.4 12.6.6 1.8 1.8.6-1.8.6-.6 1.8-.6-1.8-1.8-.6 1.8-.6z" fill="currentColor" opacity=".6" />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" className="size-4" fill="none" aria-hidden="true">
      <path d="M5 10h10m0 0-4-4m4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function RouteIcon() {
  return (
    <svg viewBox="0 0 20 20" className="size-4" fill="none" aria-hidden="true">
      <path d="M5 15c5.5 0 1.8-10 7-10 2 0 3 1.4 3 3s-1 3-3 3H7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m10 8-3 3 3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}


function StepCard({ step, index }: { step: (typeof pathSteps)[number]; index: number }) {
  const positionClass =
    index === 0
      ? 'lg:ml-0 lg:w-[84%]'
      : index === 1
        ? 'lg:ml-[7%] lg:w-[80%]'
        : index === 2
          ? 'lg:ml-[14%] lg:w-[76%]'
          : 'lg:ml-[21%] lg:w-[72%]'

  return (
    <div
      className={`relative rounded-[1.45rem] border border-purple-100 bg-white p-4 shadow-[0_12px_36px_rgba(88,28,135,0.06)] ${positionClass}`}
    >
      <div className="absolute -left-2 top-6 hidden size-4 rounded-full border-4 border-white bg-purple-500 lg:block" />

      <div className="flex items-start gap-3">
        <div className={`grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${step.accent} text-white shadow-sm`}>
          <RouteIcon />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[0.65rem] font-black uppercase tracking-[0.16em] text-purple-500">
                {step.number}
              </p>
              <h3 className="mt-1 text-lg font-black tracking-[-0.04em] text-slate-950">
                {step.title}
              </h3>
            </div>

            <span className="shrink-0 rounded-full bg-purple-50 px-3 py-1 text-xs font-black text-purple-700">
              {step.value}
            </span>
          </div>

          <p className="mt-2 text-sm font-semibold leading-6 text-slate-500">
            {step.text}
          </p>
        </div>
      </div>
    </div>
  )
}

function CareerCard({ card, index }: { card: (typeof careerCards)[number]; index: number }) {
  return (
    <div
      className={`relative overflow-hidden rounded-[1.5rem] border border-purple-100 bg-white p-4 shadow-[0_14px_42px_rgba(88,28,135,0.07)] ${
        index === 0
          ? 'lg:mr-[18%]'
          : index === 1
            ? 'lg:ml-[10%] lg:mr-[8%]'
            : 'lg:ml-[22%]'
      }`}
    >
      <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${card.accent}`} />
      <div className="absolute -right-10 -top-10 size-24 rounded-full bg-purple-100/50 blur-xl" />

      <div className="relative flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className={`grid size-11 place-items-center rounded-2xl bg-gradient-to-br ${card.accent} text-white shadow-sm`}>
            <SparkIcon />
          </div>

          <div>
            <h3 className="text-base font-black tracking-[-0.04em] text-slate-950">
              {card.title}
            </h3>
            <p className="mt-1 text-xs font-bold text-slate-500">{card.time}</p>
          </div>
        </div>

        <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-black text-purple-700">
          {card.tag}
        </span>
      </div>

      <div className="relative mt-4 grid grid-cols-2 gap-2">
        <div className="rounded-2xl bg-slate-50 px-3 py-2">
          <p className="text-[0.58rem] font-black uppercase tracking-[0.12em] text-slate-400">Fit</p>
          <p className="mt-1 text-lg font-black text-slate-950">{card.fit}</p>
        </div>

        <div className="rounded-2xl bg-slate-50 px-3 py-2">
          <p className="text-[0.58rem] font-black uppercase tracking-[0.12em] text-slate-400">Payback</p>
          <p className="mt-1 text-lg font-black text-slate-950">{card.payback}</p>
        </div>
      </div>

      <p className="relative mt-3 text-xs font-black uppercase tracking-[0.13em] text-purple-600">
        {card.confidence} confidence
      </p>
    </div>
  )
}

function CareerPathVisual() {
  return (
    <motion.div
      className="relative overflow-hidden rounded-[2.2rem] border border-purple-100 bg-white p-4 shadow-[0_18px_60px_rgba(88,28,135,0.07)] sm:p-5 lg:p-6"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-120px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_10%,rgba(147,51,234,0.10),transparent_30%),radial-gradient(circle_at_90%_80%,rgba(192,132,252,0.10),transparent_34%),linear-gradient(135deg,#ffffff,#fbf8ff)]" />

      <div className="relative grid gap-6 lg:grid-cols-[0.88fr_1.12fr] lg:gap-8">
        <div className="relative">
          <div className="absolute left-5 top-8 hidden h-[calc(100%-4rem)] w-px bg-gradient-to-b from-purple-200 via-purple-100 to-transparent lg:block" />

          <div className="grid gap-3">
            {pathSteps.map((step, index) => (
              <StepCard key={step.title} step={step} index={index} />
            ))}
          </div>
        </div>

        <div className="relative min-h-[430px] overflow-hidden rounded-[1.7rem] border border-purple-100 bg-white/78 p-4 sm:p-5">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 620 460" fill="none" preserveAspectRatio="none">
            <path
              d="M70 90 C210 20 340 92 430 170 C520 248 430 355 555 410"
              stroke="#E9D5FF"
              strokeWidth="2"
              strokeDasharray="8 12"
            />
            <path
              d="M80 380 C180 285 270 335 355 235 C420 160 485 140 560 96"
              stroke="#EDE9FE"
              strokeWidth="2"
              strokeDasharray="8 12"
            />
            <circle cx="105" cy="95" r="46" fill="#FAF5FF" stroke="#E9D5FF" />
            <circle cx="520" cy="388" r="58" fill="#FAF5FF" stroke="#E9D5FF" />
          </svg>

          <div className="relative grid gap-4">
            {careerCards.map((card, index) => (
              <CareerCard key={card.title} card={card} index={index} />
            ))}
          </div>

          <div className="absolute bottom-5 right-5 rounded-[1.25rem] border border-purple-100 bg-white px-4 py-3 shadow-[0_12px_32px_rgba(88,28,135,0.07)]">
            <p className="text-xs font-black uppercase tracking-[0.16em] text-purple-500">AI pick</p>
            <p className="mt-1 text-sm font-black text-slate-950">Safer route found</p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

function CareerPathsSection() {
  return (
    <section id="career-paths" className="relative overflow-hidden px-4 pb-8 pt-6 sm:px-6 sm:pb-10 sm:pt-8 lg:px-8 lg:pb-14 lg:pt-8">
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(180deg,#ffffff_0%,#fbf8ff_46%,#ffffff_100%)]" />
      <div className="absolute left-[-14rem] top-8 -z-10 h-[28rem] w-[28rem] rounded-full bg-purple-100/38 blur-2xl" />
      <div className="absolute right-[-14rem] bottom-10 -z-10 h-[28rem] w-[28rem] rounded-full bg-fuchsia-100/24 blur-2xl" />

      <div className="mx-auto max-w-[1480px]">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white/90 px-3 py-2 text-xs font-black uppercase tracking-[0.14em] text-purple-700 shadow-sm">
              <span className="grid size-6 place-items-center rounded-full bg-purple-100">
                <RouteIcon />
              </span>
              Career paths
            </div>

            <h2 className="mt-5 max-w-4xl text-4xl font-black leading-[1] tracking-[-0.065em] text-slate-950 sm:text-6xl lg:text-7xl">
              Choose the path before the{' '}
              <span className="bg-[linear-gradient(135deg,#A855F7,#9333EA_48%,#6D28D9)] bg-clip-text text-transparent">
                course.
              </span>
            </h2>
          </motion.div>

          <motion.div
            className="max-w-2xl lg:justify-self-end"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.08 }}
          >
            <p className="text-base font-semibold leading-7 text-slate-600 sm:text-lg sm:leading-8">
              CareerLane maps your profile to practical role routes, then checks which course path has enough fit, demand, proof, and payback to be worth your money.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {['Fit score', 'Skill gaps', 'Payback plan', 'Safer alternatives'].map((item) => (
                <span key={item} className="rounded-full border border-purple-100 bg-white px-4 py-2 text-sm font-black text-slate-600 shadow-sm">
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="mt-8">
          <CareerPathVisual />
        </div>

        <div className="mt-5 flex flex-col gap-3 rounded-[1.5rem] border border-purple-100 bg-white p-4 shadow-[0_16px_48px_rgba(88,28,135,0.06)] sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <p className="text-sm font-bold leading-6 text-slate-600">
            Every route explains what to learn first, which courses to avoid, and when the investment can realistically pay back.
          </p>

          <a
            href="/login"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#C084FC_0%,#9333EA_46%,#6D28D9_100%)] px-6 py-3 text-sm font-black !text-white shadow-[0_20px_50px_rgba(147,51,234,0.24)] transition hover:-translate-y-0.5 hover:!text-white sm:w-auto"
          >
            Build my path
            <span className="transition group-hover:translate-x-1">
              <ArrowIcon />
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default CareerPathsSection
