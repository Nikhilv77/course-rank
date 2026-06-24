const footerLinks = [
  { label: "Discover", href: "#discover" },
  { label: "Rankings", href: "#rankings" },
  { label: "Compare ROI", href: "#compare" },
  { label: "Career Paths", href: "#career-paths" },
  { label: "The Lift", href: "#outcomes" },
];

const miniLinks = ["Fit score", "ROI check", "Payback", "Risk flags", "Proof"];

const trustNotes = [
  "Independent scoring logic",
  "Confidence labels",
  "Risk warnings",
];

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

function CareerLaneLogo() {
  return (
    <a href="/" aria-label="CareerLane home" className="inline-flex items-center gap-2">
      <img
        src="/logo/careerlane-logo.png"
        alt=""
        className="size-11 shrink-0"
        aria-hidden="true"
      />

      <span className="text-2xl font-black tracking-[-0.06em]">
        <span className="bg-[linear-gradient(135deg,#A855F7_0%,#9333EA_46%,#6D28D9_100%)] bg-clip-text text-transparent">
          Career
        </span>
        <span className="text-slate-950">Lane</span>
      </span>
    </a>
  );
}

function Footer() {
  return (
    <footer className="relative overflow-hidden px-4 pb-5 pt-6 sm:px-6 sm:pt-8 lg:px-8 lg:pt-8">
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(180deg,#ffffff_0%,#fbf8ff_48%,#ffffff_100%)]" />
      <div className="absolute left-[-12rem] bottom-[-14rem] -z-10 h-[28rem] w-[28rem] rounded-full bg-purple-100/36 blur-2xl" />
      <div className="absolute right-[-12rem] top-0 -z-10 h-[26rem] w-[26rem] rounded-full bg-fuchsia-100/22 blur-2xl" />

      <div className="mx-auto max-w-[1480px] overflow-hidden rounded-[2rem] border border-purple-100 bg-white p-5 shadow-[0_18px_60px_rgba(88,28,135,0.07)] sm:p-6 lg:p-8">
        <div className="relative">
          <div className="absolute -right-16 -top-16 size-40 rounded-full bg-purple-100/48 blur-2xl" />

          <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div>
              <CareerLaneLogo />

              <h2 className="mt-6 max-w-3xl text-3xl font-black leading-[1.05] tracking-[-0.065em] text-slate-950 sm:text-5xl">
                Choose the course path before you pay for the{" "}
                <span className="bg-[linear-gradient(135deg,#A855F7,#9333EA_48%,#6D28D9)] bg-clip-text text-transparent">
                  course.
                </span>
              </h2>

              <p className="mt-4 max-w-2xl text-base font-semibold leading-7 text-slate-600">
                CareerLane helps students, freshers, and career switchers compare learning paths by fit, ROI, demand, proof, payback, and risk before investing serious money.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {miniLinks.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-purple-100 bg-purple-50/70 px-4 py-2 text-sm font-black text-purple-700"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-5 grid max-w-2xl gap-2 sm:grid-cols-3">
                {trustNotes.map((item) => (
                  <div
                    key={item}
                    className="rounded-[1.1rem] border border-purple-100 bg-purple-50/60 px-4 py-3 text-sm font-black text-slate-700"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-5 lg:justify-self-end">
              <div className="rounded-[1.6rem] border border-purple-100 bg-[linear-gradient(135deg,#ffffff,#fbf8ff)] p-4 shadow-[0_14px_42px_rgba(88,28,135,0.06)] sm:p-5">
                <div className="flex items-start gap-3">
                  <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-purple-50 text-purple-700 ring-1 ring-purple-100">
                    <SparkIcon />
                  </span>

                  <div>
                    <p className="text-xs font-black uppercase tracking-[0.16em] text-purple-500">
                      Start with clarity
                    </p>
                    <h3 className="mt-1 text-xl font-black tracking-[-0.05em] text-slate-950">
                      Get your first path report.
                    </h3>
                    <p className="mt-2 text-sm font-semibold leading-6 text-slate-500">
                      Answer a few questions and see which route is worth exploring first.
                    </p>
                  </div>
                </div>

                <a
                  href="/login"
                  className="group mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#C084FC_0%,#9333EA_46%,#6D28D9_100%)] px-6 py-3 text-sm font-black !text-white shadow-[0_20px_50px_rgba(147,51,234,0.24)] transition hover:-translate-y-0.5 hover:!text-white"
                >
                  Get My Report
                  <span className="!text-white transition group-hover:translate-x-1">
                    <ArrowIcon />
                  </span>
                </a>
              </div>

              <nav className="flex flex-wrap gap-2 lg:max-w-[28rem] lg:justify-end">
                {footerLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="rounded-full border border-purple-100 bg-white px-4 py-2 text-sm font-black text-slate-600 shadow-sm transition hover:border-purple-200 hover:bg-purple-50 hover:text-purple-700"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>
          </div>

          <div className="relative mt-8 flex flex-col gap-3 border-t border-purple-100 pt-5 text-sm font-bold text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} CareerLane. All rights reserved.</p>

            <div className="flex flex-wrap gap-4">
              <a href="/privacy" className="transition hover:text-purple-700">
                Privacy
              </a>
              <a href="/terms" className="transition hover:text-purple-700">
                Terms
              </a>
              <a href="mailto:hello@careerlane.ai" className="transition hover:text-purple-700">
                Contact
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
