import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { fetchEvent, registerForEvent } from '../api/events'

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

function formatDate(dateStr) {
  const d = new Date(dateStr + 'T00:00:00')
  return d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
}

function ConfirmationView({ booking, onBack }) {
  return (
    <div className="reg-confirmation">
      <div className="confirm-icon">✅</div>
      <h2>Registration Confirmed!</h2>
      <p className="confirm-subtitle">Your booking is confirmed. See you at the event!</p>

      <div className="confirm-card">
        <div className="confirm-booking-id">
          <span className="confirm-label">Booking ID</span>
          <span className="confirm-value booking-id">{booking.booking_id}</span>
        </div>

        <div className="confirm-divider" />

        <div className="confirm-event-name">{booking.event_name}</div>

        <div className="confirm-details">
          <div className="confirm-row">
            <span>📅</span>
            <span>{formatDate(booking.event_date)} &nbsp;•&nbsp; {booking.event_time}</span>
          </div>
          <div className="confirm-row">
            <span>📍</span>
            <span>{booking.event_venue}</span>
          </div>
          <div className="confirm-row">
            <span>👤</span>
            <span>{booking.attendee_name}</span>
          </div>
          <div className="confirm-row">
            <span>✉️</span>
            <span>{booking.attendee_email}</span>
          </div>
          <div className="confirm-row">
            <span>📱</span>
            <span>{booking.attendee_phone}</span>
          </div>
          <div className="confirm-row">
            <span>🎟️</span>
            <span>{booking.tickets} ticket{booking.tickets > 1 ? 's' : ''}</span>
          </div>
        </div>

        <div className="confirm-divider" />

        <div className="confirm-total-row">
          <span>Total Paid</span>
          {booking.is_free ? (
            <span className="confirm-total free">FREE</span>
          ) : (
            <span className="confirm-total">₹{booking.total_price.toLocaleString('en-IN')}</span>
          )}
        </div>
      </div>

      <p className="confirm-note">
        A confirmation has been sent to <strong>{booking.attendee_email}</strong>
      </p>

      <button className="btn-back-home" onClick={onBack}>
        ← Back to Events
      </button>
    </div>
  )
}

export default function RegistrationPage() {
  const { eventId } = useParams()
  const navigate = useNavigate()

  const [event, setEvent] = useState(null)
  const [loadingEvent, setLoadingEvent] = useState(true)
  const [eventError, setEventError] = useState(null)

  const [form, setForm] = useState({ name: '', email: '', phone: '', tickets: 1, requirements: '' })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState(null)
  const [booking, setBooking] = useState(null)

  useEffect(() => {
    fetchEvent(eventId)
      .then(setEvent)
      .catch(() => setEventError('Event not found.'))
      .finally(() => setLoadingEvent(false))
  }, [eventId])

  function validate() {
    const e = {}
    if (!form.name.trim()) e.name = 'Full name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email'
    if (!form.phone.trim()) e.phone = 'Phone number is required'
    else if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s/g, ''))) e.phone = 'Enter a valid 10-digit Indian mobile number'
    if (form.tickets < 1 || form.tickets > 10) e.tickets = 'Tickets must be between 1 and 10'
    return e
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setErrors({})
    setSubmitting(true)
    setSubmitError(null)
    try {
      const result = await registerForEvent({
        event_id: Number(eventId),
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        tickets: form.tickets,
        requirements: form.requirements.trim(),
      })
      setBooking(result)
    } catch (err) {
      setSubmitError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  function set(field) {
    return (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }))
  }

  if (loadingEvent) {
    return (
      <div className="reg-page">
        <div className="reg-loading">Loading event details…</div>
      </div>
    )
  }

  if (eventError) {
    return (
      <div className="reg-page">
        <div className="reg-error-box">
          <p>{eventError}</p>
          <button className="btn-back-home" onClick={() => navigate('/')}>← Back to Events</button>
        </div>
      </div>
    )
  }

  if (booking) {
    return (
      <div className="reg-page">
        <ConfirmationView booking={booking} onBack={() => navigate('/')} />
      </div>
    )
  }

  const color = CATEGORY_COLORS[event.category] || '#7C3AED'
  const totalPrice = event.price * form.tickets

  return (
    <div className="reg-page">
      {/* Back */}
      <button className="btn-back" onClick={() => navigate(-1)}>← Back</button>

      <div className="reg-layout">
        {/* Left — Event Summary */}
        <aside className="reg-event-summary">
          <div className="reg-event-banner" style={{ background: `linear-gradient(135deg, ${color}33 0%, ${color}66 100%)` }}>
            <span className="reg-event-emoji">{event.image_emoji}</span>
          </div>
          <div className="reg-event-info">
            <span className="reg-event-cat" style={{ backgroundColor: color }}>{event.category}</span>
            <h2 className="reg-event-name">{event.name}</h2>
            <p className="reg-event-desc">{event.description}</p>

            <div className="reg-event-meta">
              <div className="reg-meta-row"><span>📅</span><span>{formatDate(event.date)}</span></div>
              <div className="reg-meta-row"><span>🕐</span><span>{event.time}</span></div>
              <div className="reg-meta-row"><span>📍</span><span>{event.venue}, {event.location}</span></div>
              <div className="reg-meta-row">
                <span>🎟️</span>
                {event.is_free
                  ? <span className="reg-free-badge">FREE Entry</span>
                  : <span>₹{event.price.toLocaleString('en-IN')} / ticket</span>
                }
              </div>
            </div>
          </div>
        </aside>

        {/* Right — Registration Form */}
        <main className="reg-form-wrap">
          <h1 className="reg-form-title">Register for this Event</h1>
          <p className="reg-form-subtitle">Fill in your details to secure your spot.</p>

          {submitError && <div className="reg-submit-error">{submitError}</div>}

          <form className="reg-form" onSubmit={handleSubmit} noValidate>
            <div className="reg-field">
              <label>Full Name <span className="req">*</span></label>
              <input
                type="text"
                placeholder="e.g. Sachin Sharma"
                value={form.name}
                onChange={set('name')}
                className={errors.name ? 'invalid' : ''}
              />
              {errors.name && <span className="field-error">{errors.name}</span>}
            </div>

            <div className="reg-field">
              <label>Email Address <span className="req">*</span></label>
              <input
                type="email"
                placeholder="e.g. sachin@example.com"
                value={form.email}
                onChange={set('email')}
                className={errors.email ? 'invalid' : ''}
              />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </div>

            <div className="reg-field">
              <label>Mobile Number <span className="req">*</span></label>
              <input
                type="tel"
                placeholder="e.g. 9876543210"
                value={form.phone}
                onChange={set('phone')}
                className={errors.phone ? 'invalid' : ''}
              />
              {errors.phone && <span className="field-error">{errors.phone}</span>}
            </div>

            <div className="reg-field">
              <label>Number of Tickets <span className="req">*</span></label>
              <div className="ticket-stepper">
                <button
                  type="button"
                  className="stepper-btn"
                  onClick={() => setForm((p) => ({ ...p, tickets: Math.max(1, p.tickets - 1) }))}
                  disabled={form.tickets <= 1}
                >−</button>
                <span className="stepper-val">{form.tickets}</span>
                <button
                  type="button"
                  className="stepper-btn"
                  onClick={() => setForm((p) => ({ ...p, tickets: Math.min(10, p.tickets + 1) }))}
                  disabled={form.tickets >= 10}
                >+</button>
              </div>
              {errors.tickets && <span className="field-error">{errors.tickets}</span>}
            </div>

            <div className="reg-field">
              <label>Special Requirements <span className="opt">(optional)</span></label>
              <textarea
                placeholder="Dietary needs, accessibility requirements, etc."
                value={form.requirements}
                onChange={set('requirements')}
                rows={3}
              />
            </div>

            {/* Order Summary */}
            <div className="order-summary">
              <div className="order-row">
                <span>Ticket price</span>
                <span>{event.is_free ? 'FREE' : `₹${event.price.toLocaleString('en-IN')}`}</span>
              </div>
              <div className="order-row">
                <span>Quantity</span>
                <span>× {form.tickets}</span>
              </div>
              <div className="order-divider" />
              <div className="order-row total">
                <span>Total</span>
                <span>{event.is_free ? 'FREE' : `₹${totalPrice.toLocaleString('en-IN')}`}</span>
              </div>
            </div>

            <button
              type="submit"
              className="btn-register-submit"
              disabled={submitting}
            >
              {submitting ? 'Registering…' : event.is_free ? '✅ Register for Free' : `✅ Pay ₹${totalPrice.toLocaleString('en-IN')} & Register`}
            </button>
          </form>
        </main>
      </div>
    </div>
  )
}
