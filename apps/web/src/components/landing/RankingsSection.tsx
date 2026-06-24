import { motion } from 'framer-motion'

const rankedCourses = [
  {
    rank: '01',
    title: 'Full Stack Development',
    type: 'Project-led path',
    score: 92,
    roi: '4.8x',
    fee: 'Rs.75k',
    payback: '7 mo',
    proof: 'High',
    risk: 'Low',
    note: 'Best balance of demand, portfolio proof, and payback speed.',
  },
  {
    rank: '02',
    title: 'Data Analytics',
    type: 'Entry-friendly path',
    score: 88,
    roi: '4.2x',
    fee: 'Rs.58k',
    payback: '8 mo',
    proof: 'Medium',
    risk: 'Medium',
    note: 'Lower fee and strong demand, but outcome proof varies by provider.',
  },
  {
    rank: '03',
    title: 'Product Management',
    type: 'Career-switch path',
    score: 76,
    roi: '2.9x',
    fee: 'Rs.1.2L',
    payback: '11 mo',
    proof: 'Low',
    risk: 'Watch',
    note: 'Can work well with prior experience, but high-fee options need caution.',
  },
]

const scoreSignals = [
  { label: 'ROI', weight: '30%', width: '86%' },
  { label: 'Demand', weight: '22%', width: '76%' },
  { label: 'Proof', weight: '18%', width: '66%' },
  { label: 'Fit', weight: '20%', width: '72%' },
  { label: 'Risk', weight: '10%', width: '44%' },
]

function SparkIcon() {
  return (
    <svg viewBox="0 0 20 20" className="size-4" fill="none" aria-hidden="true">
      <path d="m10 2.8 1.35 4.05 4.05 1.35-4.05 1.35L10 13.6 8.65 9.55 4.6 8.2l4.05-1.35z" fill="currentColor" />
      <path d="m15.4 12.6.6 1.8 1.8.6-1.8.6-.6 1.8-.6-1.8-1.8-.6 1.8-.6z" fill="currentColor" opacity=".65" />
    </svg>
  )
}

function ScoreRing({ score }: { score: number }) {
  return (
    <div
      className="grid size-24 shrink-0 place-items-center rounded-full"
      style={{
        background: `radial-gradient(circle,#ffffff 58%,transparent 60%),conic-gradient(#7c3aed ${score}%,#f3e8ff ${score}% 100%)`,
      }}
    >
      <div className="text-center">
        <p className="text-2xl font-black tracking-[-0.06em] text-slate-950">{score}</p>
        <p className="text-[0.58rem] font-black uppercase tracking-[0.12em] text-purple-500">Score</p>
      </div>
    </div>
  )
}

function MetricPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-white/90 px-3 py-2 ring-1 ring-purple-100">
      <p className="text-[0.58rem] font-black uppercase tracking-[0.12em] text-slate-400">{label}</p>
      <p className="mt-1 text-sm font-black text-slate-950">{value}</p>
    </div>
  )
}

function ChallengerRow({ course, index }: { course: (typeof rankedCourses)[number]; index: number }) {
  const riskTone = course.risk === 'Watch' ? 'text-amber-700 bg-amber-50' : 'text-purple-700 bg-purple-50'

  return (
    <motion.article
      className="relative grid gap-4 rounded-[1.35rem] border border-purple-100 bg-white p-4 shadow-[0_12px_34px_rgba(88,28,135,0.055)] sm:grid-cols-[auto_1fr_auto] sm:items-center"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
    >
      <div className="grid size-12 place-items-center rounded-2xl bg-purple-50 text-sm font-black text-purple-700 ring-1 ring-purple-100">
        {course.rank}
      </div>

      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-lg font-black tracking-[-0.045em] text-slate-950">{course.title}</h3>
          <span className={`rounded-full px-2.5 py-1 text-[0.68rem] font-black ${riskTone}`}>
            {course.risk} risk
          </span>
        </div>
        <p className="mt-1 text-sm font-bold text-slate-500">{course.note}</p>
      </div>

      <div className="grid grid-cols-3 gap-2 sm:w-64">
        <MetricPill label="ROI" value={course.roi} />
        <MetricPill label="Fee" value={course.fee} />
        <MetricPill label="Proof" value={course.proof} />
      </div>
    </motion.article>
  )
}

function RankingsSection() {
  const winner = rankedCourses[0]
  const challengers = rankedCourses.slice(1)

  return (
    <section id="rankings" className="relative overflow-hidden px-4 pb-8 pt-6 sm:px-6 sm:pb-10 sm:pt-8 lg:px-8 lg:pb-14 lg:pt-8">
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(180deg,#ffffff_0%,#fbf8ff_48%,#ffffff_100%)]" />
      <div className="absolute right-[-12rem] top-10 -z-10 hidden h-[28rem] w-[28rem] rounded-full bg-purple-100/34 blur-2xl md:block" />

      <div className="mx-auto max-w-[1480px]">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:gap-10">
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
              Course score board
            </div>

            <h2 className="mt-5 max-w-3xl text-4xl font-black leading-[1] tracking-[-0.065em] text-slate-950 sm:mt-6 sm:text-6xl">
              Find the path with the best{' '}
              <span className="bg-[linear-gradient(135deg,#A855F7,#9333EA_48%,#6D28D9)] bg-clip-text text-transparent">
                upside.
              </span>
            </h2>
          </motion.div>

          <motion.p
            className="max-w-2xl text-base font-semibold leading-7 text-slate-600 sm:text-lg sm:leading-8 lg:justify-self-end"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.08 }}
          >
            CareerLane turns course noise into a ranked decision board, using ROI,
            market demand, placement proof, fee transparency, payback time, risk,
            and your personal fit.
          </motion.p>
        </div>

        <div className="mt-7 grid gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.9fr)]">
          <div className="grid gap-4">
            <motion.article
              className="relative overflow-hidden rounded-[2rem] border border-purple-100 bg-[linear-gradient(135deg,#ffffff,#fbf7ff)] p-5 shadow-[0_22px_70px_rgba(88,28,135,0.09)]"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.55 }}
            >
              <div className="absolute right-0 top-0 h-28 w-28 rounded-bl-[4rem] bg-purple-100/70" />

              <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.16em] text-purple-500">
                    Top ranked path
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <span className="rounded-2xl bg-slate-950 px-3 py-2 text-sm font-black text-white">
                      #{winner.rank}
                    </span>
                    <h3 className="text-3xl font-black tracking-[-0.065em] text-slate-950">
                      {winner.title}
                    </h3>
                  </div>
                  <p className="mt-3 max-w-2xl text-sm font-semibold leading-6 text-slate-600">
                    {winner.note}
                  </p>
                </div>

                <ScoreRing score={winner.score} />
              </div>

              <div className="relative mt-5 grid gap-2 sm:grid-cols-5">
                <MetricPill label="ROI" value={winner.roi} />
                <MetricPill label="Fee" value={winner.fee} />
                <MetricPill label="Payback" value={winner.payback} />
                <MetricPill label="Proof" value={winner.proof} />
                <MetricPill label="Risk" value={winner.risk} />
              </div>
            </motion.article>

            {challengers.map((course, index) => (
              <ChallengerRow key={course.title} course={course} index={index} />
            ))}
          </div>

          <motion.aside
            className="rounded-[2rem] border border-purple-100 bg-white p-5 shadow-[0_18px_54px_rgba(88,28,135,0.07)]"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.12 }}
          >
            <p className="text-xs font-black uppercase tracking-[0.16em] text-purple-500">
              Score anatomy
            </p>
            <h3 className="mt-2 text-2xl font-black tracking-[-0.055em] text-slate-950">
              A ranking should explain itself.
            </h3>
            <p className="mt-3 text-sm font-semibold leading-6 text-slate-600">
              Every score is broken into signals, so users can see why a course ranks
              higher and where the confidence may be weak.
            </p>

            <div className="mt-5 space-y-4">
              {scoreSignals.map((signal) => (
                <div key={signal.label}>
                  <div className="mb-2 flex items-center justify-between text-xs font-black uppercase tracking-[0.12em]">
                    <span className="text-slate-400">{signal.label}</span>
                    <span className="text-purple-700">{signal.weight}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-purple-50">
                    <div className="h-full rounded-full bg-[linear-gradient(135deg,#C084FC,#9333EA_48%,#6D28D9)]" style={{ width: signal.width }} />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-[1.25rem] bg-slate-950 p-4 text-white">
              <p className="text-xs font-black uppercase tracking-[0.14em] text-purple-200">
                Confidence note
              </p>
              <p className="mt-2 text-sm font-semibold leading-6 text-purple-50">
                Low proof does not mean bad. It means CareerLane needs stronger public
                outcomes before recommending it confidently.
              </p>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  )
}

export default RankingsSection
