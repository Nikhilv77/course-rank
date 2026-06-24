import { UserButton } from '@clerk/react'
import type { ReactNode } from 'react'

function CourseRankLogo() {
  return (
    <div className="inline-flex items-center gap-2" aria-label="CourseRank">
      <img
        src="/logo/careerlane-logo.png"
        alt=""
        className="size-9 shrink-0"
        aria-hidden="true"
      />

      <span className="text-xl font-black tracking-[-0.06em]">
        <span className="bg-[linear-gradient(135deg,#A855F7_0%,#9333EA_48%,#6D28D9_100%)] bg-clip-text text-transparent">
          Course
        </span>
        <span className="text-slate-950">Rank</span>
      </span>
    </div>
  )
}

function AppShell({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen bg-white text-slate-950">
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(180deg,#ffffff_0%,#fbf8ff_48%,#ffffff_100%)]" />
      <div className="absolute left-[-16rem] top-[-14rem] -z-10 size-[34rem] rounded-full bg-purple-100/55 blur-3xl" />

      <header className="sticky top-0 z-30 border-b border-purple-100/70 bg-white/82 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1180px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <CourseRankLogo />
          <UserButton />
        </div>
      </header>

      <div className="mx-auto max-w-[1180px] px-4 py-8 sm:px-6 lg:px-8">{children}</div>
    </main>
  )
}

export default AppShell
