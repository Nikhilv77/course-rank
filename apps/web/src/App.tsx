import LoginPage from './pages/LoginPage'

function App({ clerkConfigured }: { clerkConfigured: boolean }) {
  return <LoginPage clerkConfigured={clerkConfigured} />
}

export default App
