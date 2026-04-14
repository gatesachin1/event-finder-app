export default function EmptyState({ searched, interests, location, date }) {
  if (!searched) {
    return (
      <div className="state-box">
        <span className="state-icon">🎯</span>
        <h3>Find your perfect event</h3>
        <p>
          Select your interests, confirm your location, and optionally pick a date.
          We'll show you the best matching events in Pune.
        </p>
      </div>
    )
  }

  return (
    <div className="state-box">
      <span className="state-icon">🔍</span>
      <h3>No events found</h3>
      <p>
        We couldn't find events matching{' '}
        <strong>{interests.length > 0 ? interests.join(', ') : 'your search'}</strong>
        {location ? ` in ${location}` : ''}
        {date ? ` on ${date}` : ''}.
        <br /><br />
        Try selecting different interests or clearing the date filter.
      </p>
    </div>
  )
}
