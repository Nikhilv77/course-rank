import { motion } from 'framer-motion'
import dashboardImage from '../assets/dashboard.png'
import rankingsImage from '../assets/rankings.png'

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

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09Z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z" />
      <path fill="#FBBC05" d="M5.84 14.1A6.61 6.61 0 0 1 5.5 12c0-.73.12-1.43.34-2.1V7.06H2.18A10.96 10.96 0 0 0 1 12c0 1.77.42 3.45 1.18 4.94l3.66-2.84Z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06L5.84 9.9C6.71 7.31 9.14 5.38 12 5.38Z" />
    </svg>
  )
}

function CareerLaneLogo() {
  return (
    <a href="/" aria-label="CareerLane home" className="inline-flex items-center gap-2">
      <img
        src="/logo/careerlane-logo.png"
        alt=""
        className="size-10 shrink-0"
        aria-hidden="true"
      />

      <span className="text-2xl font-black tracking-[-0.06em]">
        <span className="bg-[linear-gradient(135deg,#A855F7_0%,#9333EA_48%,#6D28D9_100%)] bg-clip-text text-transparent">
          Career
        </span>
        <span className="text-slate-950">Lane</span>
      </span>
    </a>
  )
}

function ProductVisual() {
  return (
    <motion.div
      className="relative hidden min-h-[34rem] lg:block"
      initial={{ opacity: 0, x: -28, scale: 0.98 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="absolute -inset-8 rounded-[3.5rem] bg-[radial-gradient(circle_at_45%_35%,rgba(147,51,234,0.16),transparent_44%),radial-gradient(circle_at_72%_78%,rgba(192,132,252,0.14),transparent_38%)] blur-2xl" />

      <div className="relative h-full overflow-hidden rounded-[2.5rem] border border-purple-100 bg-[linear-gradient(145deg,#ffffff_0%,#fbf8ff_52%,#f3e8ff_100%)] p-6">
        <div className="absolute -left-24 -top-24 size-72 rounded-full bg-purple-200/40 blur-3xl" />
        <div className="absolute -bottom-24 right-8 size-72 rounded-full bg-fuchsia-100/50 blur-3xl" />

        <motion.div
          className="relative mt-8 overflow-hidden rounded-[1.7rem] border border-white bg-white shadow-[0_30px_90px_rgba(88,28,135,0.16)] ring-1 ring-purple-100"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        >
          <img
            src={dashboardImage}
            alt="CareerLane dashboard preview"
            className="block w-full"
            decoding="async"
          />
        </motion.div>

        <motion.div
          className="absolute bottom-12 right-8 w-[58%] overflow-hidden rounded-[1.35rem] border border-white bg-white shadow-[0_26px_75px_rgba(88,28,135,0.20)] ring-1 ring-purple-100"
          initial={{ opacity: 0, y: 26, rotate: 2 }}
          animate={{ opacity: 1, y: 0, rotate: 1.2 }}
          transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            src={rankingsImage}
            alt="CareerLane rankings preview"
            className="block w-full"
            decoding="async"
          />
        </motion.div>
      </div>
    </motion.div>
  )
}

function LoginCard() {
  return (
    <motion.div
      className="w-full max-w-[28rem] rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-[0_22px_70px_rgba(15,23,42,0.07)] sm:p-6"
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <div>
        <p className="text-sm font-black text-purple-700">Welcome back</p>

        <h1 className="mt-2 text-3xl font-black leading-[1.05] tracking-[-0.055em] text-slate-950 sm:text-[2.35rem]">
          Sign in to your account.
        </h1>

        <p className="mt-3 text-sm font-medium leading-6 text-slate-600">
          Continue your CareerLane report and saved comparisons.
        </p>
      </div>

      <form className="mt-6 grid gap-3.5" onSubmit={(event) => event.preventDefault()}>
        <button
          type="button"
          className="inline-flex h-12 items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 text-sm font-black text-slate-800 transition hover:border-slate-300 hover:bg-slate-50"
        >
          <GoogleIcon />
          Continue with Google
        </button>

        <div className="flex items-center gap-3 py-1">
          <div className="h-px flex-1 bg-slate-200" />
          <span className="text-[0.68rem] font-black uppercase tracking-[0.16em] text-slate-400">
            or
          </span>
          <div className="h-px flex-1 bg-slate-200" />
        </div>

        <label className="grid gap-2">
          <span className="text-[0.7rem] font-black uppercase tracking-[0.14em] text-slate-500">
            Email address
          </span>

          <input
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            className="h-12 rounded-2xl border border-slate-200 bg-white px-4 text-sm font-bold text-slate-950 outline-none transition placeholder:text-slate-300 focus:border-purple-300 focus:ring-4 focus:ring-purple-100"
          />
        </label>

        <label className="grid gap-2">
          <span className="text-[0.7rem] font-black uppercase tracking-[0.14em] text-slate-500">
            Password
          </span>

          <input
            type="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            className="h-12 rounded-2xl border border-slate-200 bg-white px-4 text-sm font-bold text-slate-950 outline-none transition placeholder:text-slate-300 focus:border-purple-300 focus:ring-4 focus:ring-purple-100"
          />
        </label>

        <div className="flex flex-wrap items-center justify-between gap-3 text-sm font-bold">
          <label className="inline-flex items-center gap-2 text-slate-500">
            <input
              type="checkbox"
              className="size-4 rounded border-slate-300 text-purple-600 focus:ring-purple-200"
            />
            Keep me signed in
          </label>

          <a href="/forgot-password" className="text-slate-700 transition hover:text-purple-700">
            Forgot password?
          </a>
        </div>

        <button
          type="submit"
          className="group mt-1 inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-[linear-gradient(135deg,#C084FC_0%,#9333EA_48%,#6D28D9_100%)] px-6 text-sm font-black text-white shadow-[0_18px_44px_rgba(147,51,234,0.26)] transition hover:-translate-y-0.5 hover:shadow-[0_22px_54px_rgba(147,51,234,0.34)]"
        >
          Continue
          <span className="transition group-hover:translate-x-1">
            <ArrowIcon />
          </span>
        </button>
      </form>

      <p className="mt-5 text-center text-sm font-semibold leading-6 text-slate-500">
        New to CareerLane?{' '}
        <a href="/signup" className="font-black text-purple-700 hover:text-purple-900">
          Create free report
        </a>
      </p>
    </motion.div>
  )
}

function LoginPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-950">
      <div className="relative min-h-screen px-4 py-5 sm:px-6 lg:px-8">
        <div className="absolute inset-0 -z-20 bg-[linear-gradient(180deg,#ffffff_0%,#fbf8ff_50%,#ffffff_100%)]" />
        <div className="absolute left-[-16rem] top-[-14rem] -z-10 size-[34rem] rounded-full bg-purple-100/55 blur-3xl" />
        <div className="absolute right-[-16rem] bottom-[-14rem] -z-10 size-[34rem] rounded-full bg-fuchsia-100/35 blur-3xl" />

        <header className="mx-auto flex max-w-[1180px] items-center justify-between gap-4">
          <CareerLaneLogo />

          <a
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white/70 px-4 py-2 text-sm font-black text-slate-700 backdrop-blur transition hover:border-purple-200 hover:bg-purple-50 hover:text-purple-700"
          >
            Back home
          </a>
        </header>

        <section className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-[1180px] items-center gap-12 py-10 lg:grid-cols-[1.14fr_0.86fr]">
          <ProductVisual />

          <div className="mx-auto flex w-full justify-center lg:justify-end">
            <LoginCard />
          </div>
        </section>
      </div>
    </main>
  )
}

export default LoginPage