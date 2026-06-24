import { useAuth, useUser } from '@clerk/react'
import { useQuery } from '@tanstack/react-query'

import AppShell from '../components/layout/AppShell'
import { getMe } from '../lib/api'

function DashboardPage() {
  const { getToken } = useAuth()
  const { user } = useUser()
  const name = user?.firstName ?? user?.primaryEmailAddress?.emailAddress ?? 'there'

  const meQuery = useQuery({
    queryKey: ['me'],
    queryFn: async () => {
      const token = await getToken()

      if (!token) {
        throw new Error('Missing Clerk token')
      }

      return getMe(token)
    },
  })

  return (
    <AppShell>
      <section className="grid gap-6 lg:grid-cols-[1fr_0.85fr]">
        <div className="rounded-[1.5rem] border border-purple-100 bg-white p-6 shadow-[0_18px_54px_rgba(88,28,135,0.07)] sm:p-8">
          <p className="text-sm font-black uppercase tracking-[0.14em] text-purple-700">
            Dashboard
          </p>
          <h1 className="mt-3 text-4xl font-black tracking-[-0.06em] text-slate-950 sm:text-5xl">
            Welcome, {name}.
          </h1>
          <p className="mt-4 max-w-2xl text-base font-semibold leading-7 text-slate-600">
            Your account foundation is ready. Next we will add onboarding, courses, rankings, and comparisons here.
          </p>
        </div>

        <div className="rounded-[1.5rem] border border-purple-100 bg-white p-6 shadow-[0_18px_54px_rgba(88,28,135,0.07)]">
          <p className="text-sm font-black uppercase tracking-[0.14em] text-purple-700">
            Account sync
          </p>

          {meQuery.isPending ? (
            <p className="mt-4 text-sm font-semibold text-slate-600">Syncing with the API...</p>
          ) : null}

          {meQuery.isError ? (
            <div className="mt-4 rounded-2xl bg-red-50 p-4 text-sm font-bold leading-6 text-red-700">
              Signed in with Clerk, but the backend sync failed. Make sure <code>pnpm dev:api</code> is running.
            </div>
          ) : null}

          {meQuery.data ? (
            <div className="mt-4 space-y-3 text-sm">
              <div className="rounded-2xl bg-purple-50 p-4">
                <p className="font-black text-slate-500">Database user ID</p>
                <p className="mt-1 break-all font-black text-purple-700">{meQuery.data.user.id}</p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="font-black text-slate-500">Email</p>
                <p className="mt-1 font-black text-slate-950">{meQuery.data.user.email ?? 'No email found'}</p>
              </div>
            </div>
          ) : null}
        </div>
      </section>
    </AppShell>
  )
}

export default DashboardPage
