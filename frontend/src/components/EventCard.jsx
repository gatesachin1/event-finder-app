import { useNavigate } from 'react-router-dom'

const CATEGORY_COLORS = {
  Music:         '#EC4899',
  Sports:        '#3B82F6',
  Food:          '#F97316',
  Technology:    '#8B5CF6',
  Arts:          '#14B8A6',
  Entertainment: '#F59E0B',
  Education:     '#06B6D4',
  Fitness:       '#10B981',
  Travel:        '#6366F1',
  Photography:   '#84CC16',
}

function Stars({ rating }) {
  const full = Math.floor(rating)
  const half = rating - full >= 0.5
  const empty = 5 - full - (half ? 1 : 0)
  return (
    <span>
      {'★'.repeat(full)}
      {half ? '⯨' : ''}
      {'☆'.repeat(empty)}
    </span>
  )
}

function formatDate(dateStr) {
  const d = new Date(dateStr + 'T00:00:00')
  return d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
}

export default function EventCard({ event }) {
  const navigate = useNavigate()
  const color = CATEGORY_COLORS[event.category] || '#7C3AED'
  const bannerBg = `linear-gradient(135deg, ${color}22 0%, ${color}44 100%)`

  return (
    <div
      className="event-card"
      onClick={() => navigate(`/register/${event.id}`)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && navigate(`/register/${event.id}`)}
      style={{ cursor: 'pointer' }}
    >
      <div className="card-banner" style={{ background: bannerBg }}>
        {event.image_emoji}
        <span className="card-register-hint">Click to Register</span>
      </div>

      <div className="card-body">
        <span
          className="card-category"
          style={{ backgroundColor: color }}
        >
          {event.category}
        </span>

        <div className="card-title">{event.name}</div>

        <div className="card-rating">
          <Stars rating={event.rating} />
          <span className="rating-num">{event.rating.toFixed(1)}</span>
        </div>

        <p className="card-desc">{event.description}</p>

        <div className="card-meta">
          <div className="card-meta-row">
            <span className="icon">📅</span>
            <span>{formatDate(event.date)} &nbsp;•&nbsp; {event.time}</span>
          </div>
          <div className="card-meta-row">
            <span className="icon">📍</span>
            <span>{event.venue}</span>
          </div>
        </div>

        <div className="card-footer">
          <div>
            {event.is_free ? (
              <span className="badge-free">Free</span>
            ) : (
              <span className="card-price">₹{event.price.toLocaleString('en-IN')}</span>
            )}
          </div>
          <span className="btn-register-small">Register →</span>
        </div>
      </div>
    </div>
  )
}
