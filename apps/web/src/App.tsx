import { Show } from '@clerk/react'

import DashboardPage from './pages/DashboardPage'
import LoginPage from './pages/LoginPage'

function App({ clerkConfigured }: { clerkConfigured: boolean }) {
  if (!clerkConfigured) {
    return <LoginPage clerkConfigured={false} />
  }

  return (
    <>
      <Show when="signed-out">
        <LoginPage clerkConfigured />
      </Show>
      <Show when="signed-in">
        <DashboardPage />
      </Show>
    </>
  )
}

export default App
