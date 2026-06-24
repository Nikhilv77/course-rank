import { Show, SignIn, UserButton, useUser } from '@clerk/react'

function CourseRankLogo() {
  return (
    <div className="inline-flex items-center gap-2" aria-label="CourseRank">
      <img
        src="/logo/careerlane-logo.png"
        alt=""
        className="size-10 shrink-0"
        aria-hidden="true"
      />

      <span className="text-2xl font-black tracking-[-0.06em]">
        <span className="bg-[linear-gradient(135deg,#A855F7_0%,#9333EA_48%,#6D28D9_100%)] bg-clip-text text-transparent">
          Course
        </span>
        <span className="text-slate-950">Rank</span>
      </span>
    </div>
  )
}

function SetupRequiredCard() {
  return (
    <div className="w-full max-w-[30rem] rounded-[1.75rem] border border-purple-100 bg-white p-6 shadow-[0_22px_70px_rgba(88,28,135,0.08)]">
      <p className="text-sm font-black text-purple-700">Clerk setup required</p>

      <h1 className="mt-2 text-3xl font-black leading-[1.05] tracking-[-0.055em] text-slate-950">
        Add your publishable key.
      </h1>

      <p className="mt-3 text-sm font-semibold leading-6 text-slate-600">
        Create a Clerk app, then add the key to <code>apps/web/.env.local</code>.
      </p>

      <pre className="mt-5 overflow-x-auto rounded-2xl bg-slate-950 p-4 text-sm font-bold text-purple-50">
        VITE_CLERK_PUBLISHABLE_KEY=pk_test_...
      </pre>
    </div>
  )
}

function SignedInPanel() {
  const { user } = useUser()
  const name = user?.firstName ?? user?.primaryEmailAddress?.emailAddress ?? 'there'

  return (
    <div className="w-full max-w-[30rem] rounded-[1.75rem] border border-purple-100 bg-white p-6 text-center shadow-[0_22px_70px_rgba(88,28,135,0.08)]">
      <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-purple-50 text-purple-700">
        <UserButton />
      </div>

      <h1 className="mt-5 text-3xl font-black tracking-[-0.055em] text-slate-950">
        Welcome, {name}.
      </h1>

      <p className="mt-3 text-sm font-semibold leading-6 text-slate-600">
        Authentication is working. The product dashboard will be built here next.
      </p>
    </div>
  )
}

function AuthIntro() {
  return (
    <div className="mx-auto max-w-[31rem] text-center lg:mx-0 lg:text-left">
      <CourseRankLogo />

      <h1 className="mt-8 text-4xl font-black leading-[0.98] tracking-[-0.06em] text-slate-950 sm:text-5xl">
        Sign in to compare courses with clarity.
      </h1>

      <p className="mt-5 text-base font-semibold leading-7 text-slate-600">
        CourseRank helps you review cost, outcomes, demand, and risk before choosing a program.
      </p>

      <div className="mt-8 grid gap-3 text-left">
        {['Save courses for later review', 'Compare programs side by side', 'Get recommendations based on your constraints'].map((item) => (
          <div key={item} className="flex items-center gap-3 rounded-2xl border border-purple-100 bg-white/80 px-4 py-3 text-sm font-black text-slate-700 shadow-sm">
            <span className="size-2 rounded-full bg-purple-500" />
            {item}
          </div>
        ))}
      </div>
    </div>
  )
}

const clerkAppearance = {
  elements: {
    rootBox: 'w-full',
    cardBox:
      'w-full shadow-[0_24px_80px_rgba(88,28,135,0.10)] border border-purple-100 rounded-[1.75rem]',
    card: 'gap-5 p-6 sm:p-8',
    header: 'hidden',
    headerTitle: 'hidden',
    headerSubtitle: 'hidden',
    socialButtonsBlockButton:
      'h-12 rounded-2xl border-slate-200 text-sm font-black text-slate-700 shadow-sm hover:bg-slate-50',
    dividerLine: 'bg-slate-200',
    dividerText: 'text-slate-400 font-bold',
    formFieldLabel: 'text-sm font-black text-slate-800',
    formFieldInput:
      'h-12 rounded-2xl border-slate-200 text-sm font-bold shadow-sm focus:border-purple-300 focus:ring-4 focus:ring-purple-100',
    formButtonPrimary:
      'h-12 rounded-2xl bg-[linear-gradient(135deg,#C084FC_0%,#9333EA_48%,#6D28D9_100%)] text-sm font-black shadow-[0_18px_44px_rgba(147,51,234,0.24)] hover:opacity-95',
    footerAction: 'text-sm font-semibold',
    footerActionLink: 'font-black text-purple-700 hover:text-purple-900',
  },
  variables: {
    colorPrimary: '#9333EA',
    fontFamily:
      'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  },
}

function LoginPage({ clerkConfigured }: { clerkConfigured: boolean }) {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-950">
      <div className="relative grid min-h-screen place-items-center px-4 py-8 sm:px-6 lg:px-8">
        <div className="absolute inset-0 -z-20 bg-[linear-gradient(180deg,#ffffff_0%,#fbf8ff_52%,#ffffff_100%)]" />
        <div className="absolute left-[-16rem] top-[-14rem] -z-10 size-[34rem] rounded-full bg-purple-100/55 blur-3xl" />
        <div className="absolute right-[-16rem] bottom-[-14rem] -z-10 size-[34rem] rounded-full bg-fuchsia-100/35 blur-3xl" />

        <section className="grid w-full max-w-[1120px] items-center gap-12 lg:grid-cols-[0.92fr_1.08fr]">
          <AuthIntro />

          <div className="mx-auto w-full max-w-[34rem]">
            <div className="mb-5 text-center">
              <p className="text-sm font-black uppercase tracking-[0.14em] text-purple-700">
                Account access
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-[-0.055em] text-slate-950">
                Welcome to CourseRank
              </h2>
              <p className="mt-2 text-sm font-semibold text-slate-500">
                Sign in or create an account to continue.
              </p>
            </div>

            {clerkConfigured ? (
              <>
                <Show when="signed-out">
                  <SignIn routing="hash" appearance={clerkAppearance} />
                </Show>

                <Show when="signed-in">
                  <SignedInPanel />
                </Show>
              </>
            ) : (
              <SetupRequiredCard />
            )}
          </div>
        </section>
      </div>
    </main>
  )
}

export default LoginPage
