const loaderSignals = ['ROI', 'Proof', 'Fit']

function AppLoader({ isLeaving = false }: { isLeaving?: boolean }) {
  return (
    <div
      className={`app-loader ${isLeaving ? 'app-loader--leaving' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="CareerLane is loading"
    >
      <div className="app-loader__glow" aria-hidden="true" />
      <div className="app-loader__content">
        <div className="app-loader__brand">
          <img src="/logo/careerlane-logo.png" alt="" className="app-loader__logo" aria-hidden="true" />
          <span>
            <span className="app-loader__brand-gradient">Career</span>Lane
          </span>
        </div>

        <div className="app-loader__lane-wrap" aria-hidden="true">
          <div className="app-loader__lane" />
          <div className="app-loader__runner" />
        </div>

        <div className="app-loader__signals" aria-hidden="true">
          {loaderSignals.map((signal) => (
            <span key={signal}>{signal}</span>
          ))}
        </div>

        <p className="app-loader__caption">
          Preparing your career path score
          <span className="app-loader__dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </p>
      </div>
    </div>
  )
}

export default AppLoader
