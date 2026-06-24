import { motion } from "framer-motion";
import { useState } from "react";

const faqs = [
  {
    question: "What does CareerLane help me decide?",
    answer:
      "CareerLane helps you decide which career path and course route is worth your money before you commit to a bootcamp, certification, or program.",
    signal: "Path before payment",
  },
  {
    question: "How is the Career Path Score calculated?",
    answer:
      "The score combines personal fit, course cost, expected salary upside, market demand, proof quality, learner trust, risk level, and payback time.",
    signal: "Score with context",
  },
  {
    question: "Can it warn me about risky courses?",
    answer:
      "Yes. CareerLane can flag weak placement proof, unclear refunds, high fees, long payback periods, low-confidence data, or courses that do not fit your background.",
    signal: "Risk made visible",
  },
  {
    question: "What do I get after onboarding?",
    answer:
      "You get a personalized career report with recommended paths, skill gaps, ROI comparison, payback estimate, risk notes, and a shortlist of better-fit options.",
    signal: "Personal report",
  },
  {
    question: "What if the data is not fully verified?",
    answer:
      "CareerLane should show confidence levels like high, medium, or low instead of pretending every claim is perfect. Clear confidence is part of the trust layer.",
    signal: "Confidence labels",
  },
  {
    question: "Do I need to know my exact career goal?",
    answer:
      "No. If you are confused between Full Stack, Data Analytics, UI/UX, AI/ML, Product, Cybersecurity, or other paths, CareerLane helps narrow the choice.",
    signal: "Start from confusion",
  },
];

const trustGates = [
  { label: "Fit gate", detail: "Background matches route" },
  { label: "ROI gate", detail: "Payback looks realistic" },
  { label: "Proof gate", detail: "Claims have enough signal" },
  { label: "Risk gate", detail: "No major fee trap found" },
];

const verdictTickets = [
  {
    label: "Recommended",
    title: "Full Stack route",
    detail: "High fit • 7 mo payback",
    tone: "border-emerald-100 bg-emerald-50 text-emerald-700",
  },
  {
    label: "Watch",
    title: "Product program",
    detail: "Needs stronger proof",
    tone: "border-amber-100 bg-amber-50 text-amber-700",
  },
  {
    label: "Skip for now",
    title: "High-fee bootcamp",
    detail: "Refund clarity too weak",
    tone: "border-rose-100 bg-rose-50 text-rose-700",
  },
];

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

function PlusIcon({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 20 20" className="size-4" fill="none" aria-hidden="true">
      <path
        d="M5 10h10"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M10 5v10"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        className={`origin-center transition duration-200 ${open ? "rotate-90 opacity-0" : "rotate-0 opacity-100"}`}
      />
    </svg>
  );
}

function FAQSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeFaq = faqs[activeIndex];

  return (
    <section
      id="faq"
      className="relative overflow-hidden px-4 pb-8 pt-6 sm:px-6 sm:pb-10 sm:pt-8 lg:px-8 lg:pb-14 lg:pt-8"
    >
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(180deg,#ffffff_0%,#fbf8ff_48%,#ffffff_100%)]" />
      <div className="absolute left-[-12rem] top-0 -z-10 h-[28rem] w-[28rem] rounded-full bg-purple-100/36 blur-2xl" />
      <div className="absolute right-[-12rem] bottom-[-10rem] -z-10 h-[28rem] w-[28rem] rounded-full bg-fuchsia-100/22 blur-2xl" />

      <div className="mx-auto max-w-[1480px]">
        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white/90 px-3 py-2 text-xs font-black uppercase tracking-[0.14em] text-purple-700 shadow-sm">
              <span className="grid size-6 place-items-center rounded-full bg-purple-100">
                <SparkIcon />
              </span>
              Quick clarity
            </div>

            <h2 className="mt-5 max-w-4xl text-4xl font-black leading-[1] tracking-[-0.065em] text-slate-950 sm:text-6xl lg:text-7xl">
              Questions,{" "}
              <span className="bg-[linear-gradient(135deg,#A855F7,#9333EA_48%,#6D28D9)] bg-clip-text text-transparent">
                untangled.
              </span>
            </h2>
          </motion.div>

          <motion.p
            className="max-w-2xl text-base font-semibold leading-7 text-slate-600 sm:text-lg sm:leading-8 lg:justify-self-end"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.08 }}
          >
            Straight answers for people about to spend serious money on a course and wanting proof before they choose.
          </motion.p>
        </div>

        <motion.div
          className="mt-8 grid gap-5 rounded-[2.2rem] border border-purple-100 bg-white p-4 shadow-[0_18px_60px_rgba(88,28,135,0.07)] sm:p-5 lg:grid-cols-[0.9fr_1.1fr] lg:p-6"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="grid gap-3">
            {faqs.map((faq, index) => {
              const open = activeIndex === index;

              return (
                <button
                  key={faq.question}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`group rounded-[1.35rem] border p-4 text-left transition duration-300 ${
                    open
                      ? "border-purple-300 bg-purple-50 shadow-[0_12px_34px_rgba(147,51,234,0.09)]"
                      : "border-purple-100 bg-white hover:border-purple-200 hover:bg-purple-50/50"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[0.65rem] font-black uppercase tracking-[0.16em] text-purple-500">
                        {String(index + 1).padStart(2, "0")}
                      </p>
                      <h3 className="mt-1 text-base font-black tracking-[-0.04em] text-slate-950 sm:text-lg">
                        {faq.question}
                      </h3>
                    </div>

                    <span
                      className={`grid size-9 shrink-0 place-items-center rounded-full transition ${
                        open
                          ? "bg-purple-600 text-white"
                          : "bg-purple-50 text-purple-700 group-hover:bg-purple-100"
                      }`}
                    >
                      <PlusIcon open={open} />
                    </span>
                  </div>

                  {open ? (
                    <p className="mt-3 max-w-2xl text-sm font-semibold leading-6 text-slate-600">
                      {faq.answer}
                    </p>
                  ) : null}
                </button>
              );
            })}
          </div>

          <div className="relative hidden min-h-[420px] overflow-hidden rounded-[1.8rem] border border-purple-100 bg-[linear-gradient(135deg,#ffffff,#fbf8ff)] p-5 lg:block">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_18%,rgba(147,51,234,0.10),transparent_32%),radial-gradient(circle_at_82%_70%,rgba(192,132,252,0.11),transparent_34%)]" />

            <div className="relative flex h-full flex-col">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.16em] text-purple-500">
                  Answer signal
                </p>

                <div>
                  <h3 className="mt-4 max-w-xl text-4xl font-black leading-[1] tracking-[-0.07em] text-slate-950 sm:text-5xl">
                    {activeFaq.signal}
                  </h3>

                  <p className="mt-4 max-w-xl text-base font-semibold leading-7 text-slate-600">
                    {activeFaq.answer}
                  </p>
                </div>
              </div>

              <div className="mt-8 grid gap-4 xl:grid-cols-[0.92fr_1.08fr]">
                <div className="relative overflow-hidden rounded-[1.55rem] bg-slate-950 p-4 text-white shadow-[0_16px_44px_rgba(15,23,42,0.12)]">
                  <div className="absolute -right-10 -top-10 size-32 rounded-full bg-purple-500/22 blur-xl" />
                  <div className="absolute bottom-4 right-4 rotate-[-12deg] rounded-full border-2 border-dashed border-purple-300/70 px-4 py-2 text-[0.62rem] font-black uppercase tracking-[0.18em] text-purple-200">
                    Cleared
                  </div>

                  <div className="relative">
                    <p className="text-xs font-black uppercase tracking-[0.16em] text-purple-200">
                      Decision passport
                    </p>
                    <div className="mt-4 flex items-end justify-between gap-3">
                      <div>
                        <p className="text-5xl font-black tracking-[-0.08em]">87</p>
                        <p className="mt-1 text-xs font-black uppercase tracking-[0.14em] text-slate-400">
                          Path score
                        </p>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-white/8 px-3 py-2 text-right">
                        <p className="text-lg font-black">7 mo</p>
                        <p className="text-[0.58rem] font-black uppercase tracking-[0.12em] text-slate-400">
                          Payback
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-2">
                      {trustGates.map((gate) => (
                        <div key={gate.label} className="rounded-2xl border border-white/10 bg-white/[0.06] p-3">
                          <p className="text-[0.62rem] font-black uppercase tracking-[0.13em] text-purple-200">
                            {gate.label}
                          </p>
                          <p className="mt-1 text-xs font-bold leading-5 text-slate-300">
                            {gate.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid gap-3">
                  {verdictTickets.map((ticket) => (
                    <div key={ticket.title} className="rounded-[1.25rem] border border-purple-100 bg-white p-3 shadow-[0_10px_28px_rgba(88,28,135,0.05)]">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="text-[0.62rem] font-black uppercase tracking-[0.14em] text-slate-400">
                            {ticket.label}
                          </p>
                          <p className="mt-1 text-base font-black tracking-[-0.04em] text-slate-950">
                            {ticket.title}
                          </p>
                        </div>
                        <span className={`shrink-0 rounded-full border px-3 py-1 text-xs font-black ${ticket.tone}`}>
                          Verdict
                        </span>
                      </div>
                      <p className="mt-2 text-sm font-bold text-slate-500">
                        {ticket.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative mt-5 grid gap-3 sm:grid-cols-3">
                {["Fit", "Payback", "Risk"].map((item) => (
                  <div
                    key={item}
                    className="rounded-[1.25rem] border border-purple-100 bg-white p-4 shadow-[0_12px_32px_rgba(88,28,135,0.06)]"
                  >
                    <p className="text-[0.65rem] font-black uppercase tracking-[0.14em] text-slate-400">
                      Signal
                    </p>
                    <p className="mt-2 text-2xl font-black tracking-[-0.06em] text-slate-950">
                      {item}
                    </p>
                  </div>
                ))}
              </div>

              <div className="relative mt-8 flex flex-col gap-3 rounded-[1.25rem] border border-purple-100 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm font-bold text-slate-600">
                  Still unsure? Start with your profile and one practical path score.
                </p>

                <a
                  href="/login"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#C084FC_0%,#9333EA_46%,#6D28D9_100%)] px-5 py-2.5 text-sm font-black !text-white shadow-[0_18px_42px_rgba(147,51,234,0.22)] transition hover:-translate-y-0.5 hover:!text-white"
                >
                  Get Started
                  <span className="!text-white transition group-hover:translate-x-1">
                    <ArrowIcon />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default FAQSection;
