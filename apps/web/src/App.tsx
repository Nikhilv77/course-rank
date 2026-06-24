import { useEffect, useState } from 'react'
import AppLoader from './components/AppLoader'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'

function App() {
  const [loaderPhase, setLoaderPhase] = useState<'visible' | 'leaving' | 'hidden'>('visible')
  const path = window.location.pathname
  const isAuthPage = path === '/login' || path === '/signin'

  useEffect(() => {
    const minimumLoaderTime = 1100
    const exitDuration = 300
    const startedAt = performance.now()
    let finishTimer: number | null = null
    let exitTimer: number | null = null

    const finishLoading = () => {
      const elapsed = performance.now() - startedAt
      const remainingTime = Math.max(0, minimumLoaderTime - elapsed)

      finishTimer = window.setTimeout(() => {
        setLoaderPhase('leaving')
        exitTimer = window.setTimeout(() => {
          setLoaderPhase('hidden')
        }, exitDuration)
      }, remainingTime)
    }

    if (document.readyState === 'complete') {
      finishLoading()
    } else {
      window.addEventListener('load', finishLoading, { once: true })
    }

    return () => {
      window.removeEventListener('load', finishLoading)
      if (finishTimer !== null) {
        window.clearTimeout(finishTimer)
      }
      if (exitTimer !== null) {
        window.clearTimeout(exitTimer)
      }
    }
  }, [])

  return (
    <>
      {loaderPhase !== 'hidden' ? <AppLoader isLeaving={loaderPhase === 'leaving'} /> : null}
      {isAuthPage ? <LoginPage /> : <HomePage />}
    </>
  )
}

export default App
