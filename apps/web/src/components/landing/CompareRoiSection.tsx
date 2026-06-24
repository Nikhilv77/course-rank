import { motion } from 'framer-motion'
import { useState } from 'react'

const courses = [
  {
    id: 'full-stack',
    title: 'Full Stack',
    subtitle: 'Bootcamp • React • APIs',
    fee: 'Rs.75k',
    salary: 'Rs.6-12 LPA',
    payback: '7 mo',
    roi: '4.8x',
    proof: 'High',
    risk: 'Low',
    fit: '92%',
    warning: 'Best balance of cost, projects, and hiring demand.',
    width: '86%',
    tone: 'bg-emerald-50 text-emerald-700',
    gradient: 'from-purple-500 to-violet-700',
    color: '#7C3AED',
  },
  {
    id: 'data',
    title: 'Data Analytics',
    subtitle: 'SQL • Python • BI',
    fee: 'Rs.58k',
    salary: 'Rs.5-10 LPA',
    payback: '8 mo',
    roi: '4.2x',
    proof: 'Medium',
    risk: 'Medium',
    fit: '89%',
    warning: 'Good entry path, but review quality differs by provider.',
    width: '74%',
    tone: 'bg-purple-50 text-purple-700',
    gradient: 'from-blue-500 to-indigo-600',
    color: '#3B82F6',
  },
  {
    id: 'product',
    title: 'Product Mgmt',
    subtitle: 'Strategy • Roadmaps',
    fee: 'Rs.1.2L',
    salary: 'Rs.8-16 LPA',
    payback: '11 mo',
    roi: '2.9x',
    proof: 'Low',
    risk: 'Watch',
    fit: '76%',
    warning: 'Works better with prior experience. High-fee claims need proof.',
    width: '52%',
    tone: 'bg-amber-50 text-amber-700',
    gradient: 'from-emerald-400 to-teal-600',
    color: '#22C55E',
  },
]

const chartLines = [
  {
    id: 'full-stack',
    label: '4.8x',
    color: '#7C3AED',
    points: [
      [46, 178],
      [116, 132],
      [186, 102],
      [256, 74],
      [326, 48],
    ],
  },
  {
    id: 'data',
    label: '4.2x',
    color: '#3B82F6',
    points: [
      [46, 184],
      [116, 152],
      [186, 126],
      [256, 98],
      [326, 76],
    ],
  },
  {
    id: 'product',
    label: '2.9x',
    color: '#22C55E',
    points: [
      [46, 188],
      [116, 170],
      [186, 146],
      [256, 122],
      [326, 100],
    ],
  },
]

const decisionSignals = [
  'Fee vs salary upside',
  'Payback period',
  'Placement proof',
  'Refund and EMI clarity',
]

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

function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" className="size-4" fill="none" aria-hidden="true">
      <path
        d="m5 10.3 3 3 7-7.2"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function SparkIcon() {
  return (
    <svg viewBox="0 0 20 20" className="size-4" fill="none" aria-hidden="true">
      <path
        d="m10 2.8 1.35 4.05 4.05 1.35-4.05 1.35L10 13.6 8.65 9.55 4.6 8.2l4.05-1.35z"
        fill="currentColor"
      />
    </svg>
  )
}

function TrendIcon() {
  return (
    <svg viewBox="0 0 20 20" className="size-4" fill="none" aria-hidden="true">
      <path
        d="M4 14.5 8.5 10l2.7 2.5L16 5.5m0 0h-4.5M16 5.5V10"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function CodeIcon() {
  return (
    <svg viewBox="0 0 20 20" className="size-5" fill="none" aria-hidden="true">
      <path
        d="m7.5 5-4 5 4 5M12.5 5l4 5-4 5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function PathRow({
  course,
  active,
  onClick,
}: {
  course: (typeof courses)[number]
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group flex w-full items-center gap-3 rounded-[1.15rem] border p-3 text-left transition duration-200 ${
        active
          ? 'border-purple-300 bg-purple-50'
          : 'border-slate-100 bg-white hover:border-purple-200 hover:bg-purple-50/40'
      }`}
    >
      <span
        className={`grid size-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${course.gradient} text-white shadow-sm`}
      >
        <CodeIcon />
      </span>

      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-black text-slate-950">
          {course.title}
        </span>
        <span className="mt-0.5 block truncate text-xs font-bold text-slate-500">
          {course.subtitle}
        </span>
      </span>

      <span
        className={`grid size-6 shrink-0 place-items-center rounded-lg text-white transition ${
          active ? 'bg-purple-600' : 'bg-slate-100 text-slate-300'
        }`}
      >
        <CheckIcon />
      </span>
    </button>
  )
}

function makePath(points: number[][]) {
  return `
    M ${points[0][0]} ${points[0][1]}
    C ${points[1][0] - 28} ${points[1][1]}, ${points[1][0] - 8} ${points[1][1]}, ${points[1][0]} ${points[1][1]}
    S ${points[2][0] - 8} ${points[2][1]}, ${points[2][0]} ${points[2][1]}
    S ${points[3][0] - 8} ${points[3][1]}, ${points[3][0]} ${points[3][1]}
    S ${points[4][0] - 12} ${points[4][1]}, ${points[4][0]} ${points[4][1]}
  `
}

function RoiChart({ selectedId }: { selectedId: string }) {
  const activeLine = chartLines.find((line) => line.id === selectedId) ?? chartLines[0]
  const orderedLines = chartLines.filter((line) => line.id !== selectedId).concat(activeLine)
  const activePath = makePath(activeLine.points)

  return (
    <div className="relative mt-5 overflow-hidden rounded-[1.25rem] border border-slate-100 bg-white p-2 sm:rounded-[1.35rem] sm:p-3">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_76%_18%,rgba(147,51,234,0.08),transparent_30%),linear-gradient(180deg,#ffffff,#fbf8ff)]" />

      <div className="relative h-[14rem] w-full sm:h-[17rem] lg:h-[20rem]">
        <svg viewBox="0 0 380 230" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="activeRoiFill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
            </linearGradient>
          </defs>

          {[48, 84, 120, 156, 192].map((y, index) => (
            <g key={y}>
              <path
                d={`M42 ${y} H340`}
                stroke="#EDE9FE"
                strokeWidth="1"
                strokeDasharray={index === 0 ? '0' : '5 8'}
              />
              <text x="18" y={y + 4} fill="#94A3B8" fontSize="10" fontWeight="900">
                {6 - index}x
              </text>
            </g>
          ))}

          <path
            d={`${activePath} L ${activeLine.points[4][0]} 202 L ${activeLine.points[0][0]} 202 Z`}
            fill="url(#activeRoiFill)"
          />

          {orderedLines.map((line) => {
            const active = line.id === selectedId
            const d = makePath(line.points)

            return (
              <g key={line.id}>
                <path
                  d={d}
                  fill="none"
                  stroke={line.color}
                  strokeWidth={active ? 4 : 2.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity={active ? 1 : 0.32}
                />

                {line.points.map((point, index) => (
                  <circle
                    key={`${line.id}-${index}`}
                    cx={point[0]}
                    cy={point[1]}
                    r={active ? 5 : 3.6}
                    fill="white"
                    stroke={line.color}
                    strokeWidth={active ? 3 : 2.2}
                    opacity={active ? 1 : 0.58}
                  />
                ))}

                {active ? (
                  <g>
                    <rect
                      x={line.points[4][0] + 8}
                      y={line.points[4][1] - 14}
                      width="46"
                      height="28"
                      rx="11"
                      fill="white"
                      stroke="#DDD6FE"
                    />
                    <text
                      x={line.points[4][0] + 31}
                      y={line.points[4][1] + 4}
                      textAnchor="middle"
                      fill={line.color}
                      fontSize="12"
                      fontWeight="900"
                    >
                      {line.label}
                    </text>
                  </g>
                ) : null}
              </g>
            )
          })}

          {['Y1', 'Y2', 'Y3', 'Y4', 'Y5'].map((label, index) => (
            <text
              key={label}
              x={46 + index * 70}
              y="218"
              textAnchor="middle"
              fill="#94A3B8"
              fontSize="9"
              fontWeight="900"
              letterSpacing="1.3"
            >
              {label}
            </text>
          ))}
        </svg>
      </div>
    </div>
  )
}

function MetricCard({ label, value, sub, icon }: { label: string; value: string; sub: string; icon: React.ReactNode }) {
  return (
    <div className="rounded-[1.25rem] border border-slate-100 bg-white p-4 shadow-[0_12px_30px_rgba(88,28,135,0.05)]">
      <div className="flex items-center gap-3">
        <span className="grid size-12 place-items-center rounded-full bg-purple-50 text-purple-700">
          {icon}
        </span>
        <div>
          <p className="text-2xl font-black tracking-[-0.06em] text-slate-950">{value}</p>
          <p className="text-xs font-black uppercase tracking-[0.12em] text-slate-400">
            {label}
          </p>
          <p className="mt-1 text-xs font-bold text-purple-600">{sub}</p>
        </div>
      </div>
    </div>
  )
}

function CompareBoard() {
  const [selectedId, setSelectedId] = useState(courses[0].id)
  const selected = courses.find((course) => course.id === selectedId) ?? courses[0]

  return (
    <motion.div
      className="relative order-2 lg:order-1"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="overflow-hidden rounded-[2rem] border border-purple-100 bg-white p-4 shadow-[0_18px_54px_rgba(88,28,135,0.07)] sm:p-5">
        <div className="flex flex-col gap-4 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-2xl bg-[linear-gradient(135deg,#A855F7,#7C3AED)] text-white shadow-sm">
              <TrendIcon />
            </span>
            <div>
              <h3 className="text-lg font-black tracking-[-0.04em] text-slate-950">
                Compare course investment
              </h3>
              <p className="text-sm font-semibold text-slate-500">
                ROI, payback, proof and fit.
              </p>
            </div>
          </div>

          <span className="w-fit rounded-full border border-purple-100 bg-purple-50 px-3 py-1.5 text-xs font-black text-purple-700">
            ROI preview
          </span>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(14rem,0.36fr)_minmax(0,0.64fr)]">
          <div className="min-w-0 self-start">
            <p className="mb-3 text-xs font-black uppercase tracking-[0.14em] text-slate-400">
              Select course
            </p>

            <div className="grid gap-3">
              {courses.map((course) => (
                <PathRow
                  key={course.id}
                  course={course}
                  active={course.id === selectedId}
                  onClick={() => setSelectedId(course.id)}
                />
              ))}
            </div>

            <button
              type="button"
              className="mt-3 w-full rounded-2xl border border-dashed border-purple-200 bg-purple-50/70 py-3 text-sm font-black text-purple-700 transition hover:bg-purple-100"
            >
              + Add another course
            </button>
          </div>

          <div className="min-w-0 rounded-[1.45rem] border border-slate-100 bg-white p-3 sm:p-4 lg:p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-black text-slate-950">
                  Payback over time
                </p>
                <p className="mt-1 text-xs font-bold text-slate-500">
                  Selected: {selected.title}
                </p>
              </div>

              <span className="rounded-xl border border-slate-100 bg-white px-3 py-2 text-xs font-black text-slate-600">
                5 Years
              </span>
            </div>

            <RoiChart selectedId={selectedId} />
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <MetricCard
            label="ROI"
            value={selected.roi}
            sub={selected.title}
            icon={<TrendIcon />}
          />
          <MetricCard
            label="Payback"
            value={selected.payback}
            sub="Estimated time"
            icon={<SparkIcon />}
          />
          <MetricCard
            label="Proof"
            value={selected.proof}
            sub="Outcome signal"
            icon={<CheckIcon />}
          />
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 rounded-[1.2rem] bg-purple-50 px-4 py-3">
          <p className="text-sm font-bold text-slate-600">
            Projections use fees, reviews, proof and market demand.
          </p>
          <a href="#rankings" className="shrink-0 text-sm font-black text-purple-700">
            Learn more
          </a>
        </div>
      </div>
    </motion.div>
  )
}

function CompareRoiSection() {
  return (
    <section
      id="compare"
      className="relative overflow-hidden px-4 pb-8 pt-6 sm:px-6 sm:pb-10 sm:pt-8 lg:px-8 lg:pb-14 lg:pt-8"
    >
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(180deg,#ffffff_0%,#fbf8ff_52%,#ffffff_100%)]" />
      <div className="absolute left-[-12rem] top-8 -z-10 h-[28rem] w-[28rem] rounded-full bg-purple-100/36 blur-2xl" />

      <div className="mx-auto grid max-w-[1480px] items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
        <CompareBoard />

        <motion.div
          className="order-1 mx-auto max-w-[40rem] text-center lg:order-2 lg:mx-0 lg:text-left"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white/90 px-3 py-2 text-xs font-black uppercase tracking-[0.14em] text-purple-700 shadow-sm">
            <span className="grid size-6 place-items-center rounded-full bg-purple-100">
              <SparkIcon />
            </span>
            Compare ROI
          </div>

          <h2 className="mt-5 text-4xl font-black leading-[1] tracking-[-0.065em] text-slate-950 sm:text-6xl lg:text-[4.4rem]">
            Know the payback before you{' '}
            <span className="bg-[linear-gradient(135deg,#A855F7,#9333EA_48%,#6D28D9)] bg-clip-text text-transparent">
              enroll.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-[34rem] text-base font-semibold leading-7 text-slate-600 sm:text-lg sm:leading-8 lg:mx-0">
            CareerLane compares course fees against salary upside, market demand,
            proof quality, refund clarity, EMI risk, and your personal fit.
          </p>

          <div className="mt-7 grid gap-3 text-left">
            {decisionSignals.map((item) => (
              <div key={item} className="flex items-center gap-3 text-base font-black text-slate-600">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white text-purple-700 ring-1 ring-purple-100">
                  <CheckIcon />
                </span>
                {item}
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
            <a
              href="#rankings"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#C084FC_0%,#9333EA_46%,#6D28D9_100%)] px-7 py-3.5 text-sm font-black !text-white shadow-[0_18px_38px_rgba(147,51,234,0.22)] transition hover:-translate-y-0.5 hover:!text-white sm:w-auto"
            >
              <span className="!text-white">View Course Rankings</span>
              <span className="!text-white transition group-hover:translate-x-1">
                <ArrowIcon />
              </span>
            </a>

            <a
              href="/login"
              className="inline-flex w-full items-center justify-center rounded-full border border-purple-100 bg-white/80 px-6 py-3.5 text-sm font-black text-slate-800 transition hover:border-purple-200 hover:bg-purple-50 hover:text-purple-700 sm:w-auto"
            >
              Get My Report
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default CompareRoiSection
