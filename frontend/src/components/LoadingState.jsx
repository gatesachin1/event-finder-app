function SkeletonCard() {
  return (
    <div className="skeleton-card">
      <div className="skeleton-banner" />
      <div className="skeleton-body">
        <div className="skeleton-line short" style={{ marginBottom: 14 }} />
        <div className="skeleton-line medium" />
        <div className="skeleton-line long" />
        <div className="skeleton-line long" style={{ marginBottom: 18 }} />
        <div className="skeleton-line medium" />
        <div className="skeleton-line short" />
      </div>
    </div>
  )
}

export default function LoadingState() {
  return (
    <div className="loading-grid">
      {Array.from({ length: 6 }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  )
}
