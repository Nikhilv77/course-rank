import { motion } from "framer-motion";

const wordCards = [
  {
    eyebrow: "From",
    title: "Blind",
    to: "Informed",
    text: "Stop choosing from hype, sales calls, and vague placement promises.",
  },
  {
    eyebrow: "From",
    title: "Pricey",
    to: "ROI checked",
    text: "Compare fees, salary upside, payback time, and refund clarity first.",
  },
  {
    eyebrow: "From",
    title: "Scattered",
    to: "Personal",
    text: "Get the path, skill gaps, safer alternatives, and next course shortlist.",
  },
];

const closingWords = ["Fit", "ROI", "Payback", "Demand", "Proof", "Risk"];

function SparkIcon() {
  return (
    <svg viewBox="0 0 20 20" className="size-4" fill="none" aria-hidden="true">
      <path
        d="m10 2.8 1.35 4.05 4.05 1.35-4.05 1.35L10 13.6 8.65 9.55 4.6 8.2l4.05-1.35z"
        fill="currentColor"
      />
      <path
        d="m15.4 12.6.6 1.8 1.8.6-1.8.6-.6 1.8-.6-1.8-1.8-.6 1.8-.6z"
        fill="currentColor"
        opacity=".6"
      />
    </svg>
  );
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
  );
}

function WordCard({
  item,
}: {
  item: (typeof wordCards)[number];
}) {
  return (
    <div className="group relative overflow-hidden rounded-[1.6rem] border border-purple-100 bg-white p-5 shadow-[0_16px_48px_rgba(88,28,135,0.06)] transition duration-300 hover:border-purple-200 hover:shadow-[0_20px_60px_rgba(88,28,135,0.09)]">
      <div className="absolute -right-12 -top-12 size-28 rounded-full bg-purple-100/55 blur-xl transition group-hover:bg-purple-200/60" />

      <div className="relative">
        <p className="text-xs font-black uppercase tracking-[0.16em] text-purple-500">
          {item.eyebrow}
        </p>

        <div className="mt-3 flex items-center gap-3">
          <h3 className="text-3xl font-black tracking-[-0.07em] text-slate-950 sm:text-4xl">
            {item.title}
          </h3>

          <div className="h-px flex-1 bg-gradient-to-r from-purple-200 to-transparent" />

          <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-black text-purple-700">
            to
          </span>
        </div>

        <h3 className="mt-2 bg-[linear-gradient(135deg,#A855F7,#9333EA_48%,#6D28D9)] bg-clip-text text-4xl font-black tracking-[-0.075em] text-transparent sm:text-5xl">
          {item.to}
        </h3>

        <p className="mt-4 text-sm font-semibold leading-6 text-slate-500">
          {item.text}
        </p>
      </div>
    </div>
  );
}

function TheLiftSection() {
  return (
    <section
      id="outcomes"
      className="relative overflow-hidden px-4 pb-8 pt-6 sm:px-6 sm:pb-10 sm:pt-8 lg:px-8 lg:pb-14 lg:pt-8"
    >
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(180deg,#ffffff_0%,#fbf8ff_46%,#ffffff_100%)]" />
      <div className="absolute left-[-12rem] top-8 -z-10 h-[28rem] w-[28rem] rounded-full bg-purple-100/38 blur-2xl" />
      <div className="absolute right-[-14rem] bottom-0 -z-10 h-[28rem] w-[28rem] rounded-full bg-fuchsia-100/24 blur-2xl" />

      <div className="mx-auto max-w-[1480px]">
        <motion.div
          className="mx-auto max-w-4xl text-center"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white/90 px-3 py-2 text-xs font-black uppercase tracking-[0.14em] text-purple-700 shadow-sm">
            <span className="grid size-6 place-items-center rounded-full bg-purple-100">
              <SparkIcon />
            </span>
            The Lift
          </div>

          <h2 className="mt-5 text-4xl font-black leading-[1] tracking-[-0.07em] text-slate-950 sm:text-6xl lg:text-7xl">
            Less course noise. More{" "}
            <span className="bg-[linear-gradient(135deg,#A855F7,#9333EA_48%,#6D28D9)] bg-clip-text text-transparent">
              clarity.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base font-semibold leading-7 text-slate-600 sm:text-lg sm:leading-8">
            CareerLane helps you decide whether a learning path is actually worth your time, money, and career energy.
          </p>
        </motion.div>

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {wordCards.map((item) => (
            <WordCard key={item.to} item={item} />
          ))}
        </div>

        <motion.div
          className="mt-5 overflow-hidden rounded-[2rem] border border-purple-100 bg-white p-5 shadow-[0_18px_60px_rgba(88,28,135,0.07)] sm:p-6"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.16em] text-purple-500">
                One report. One shortlist. One safer next step.
              </p>

              <h3 className="mt-3 max-w-3xl text-3xl font-black leading-[1.05] tracking-[-0.065em] text-slate-950 sm:text-5xl">
                Invest in the path that can actually move your career up.
              </h3>
            </div>

            <a
              href="/login"
              className="group inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#C084FC_0%,#9333EA_46%,#6D28D9_100%)] px-7 py-3.5 text-sm font-black !text-white shadow-[0_24px_54px_rgba(147,51,234,0.28)] transition hover:-translate-y-0.5 hover:!text-white sm:w-auto"
            >
              Get my report
              <span className="!text-white transition group-hover:translate-x-1">
                <ArrowIcon />
              </span>
            </a>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {closingWords.map((word) => (
              <span
                key={word}
                className="rounded-full border border-purple-100 bg-purple-50/70 px-4 py-2 text-sm font-black text-purple-700"
              >
                {word}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default TheLiftSection;
