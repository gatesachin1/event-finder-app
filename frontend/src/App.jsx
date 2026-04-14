import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import { fetchInterests, fetchRecommendations } from './api/events'
import InterestSelector from './components/InterestSelector'
import EventGrid from './components/EventGrid'
import LoadingState from './components/LoadingState'
import EmptyState from './components/EmptyState'
import RegistrationPage from './components/RegistrationPage'
import './styles/global.css'

function App() {
  const [allInterests, setAllInterests] = useState([])
  const [selectedInterests, setSelectedInterests] = useState([])
  const [location, setLocation] = useState('Pune')
  const [date, setDate] = useState('')
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchInterests()
      .then(setAllInterests)
      .catch(() => setError('Could not load interests. Make sure the backend is running on port 8000.'))
  }, [])

  async function handleSearch(e) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setSearched(true)
    try {
      const result = await fetchRecommendations(selectedInterests, location, date)
      setEvents(result.events)
    } catch {
      setError('Failed to fetch recommendations. Make sure the backend is running on port 8000.')
      setEvents([])
    } finally {
      setLoading(false)
    }
  }

  const today = new Date().toISOString().split('T')[0]

  function HomePage() {
    return (
      <>
        <header className="app-header">
          <h1>🎉 Event Finder</h1>
          <p>Discover events in Pune tailored to your interests</p>
        </header>

        <div className="search-panel">
          <h2>Find Events</h2>
          <form onSubmit={handleSearch}>
            <InterestSelector
              allInterests={allInterests}
              selected={selectedInterests}
              onChange={setSelectedInterests}
            />

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="location">Location</label>
                <input
                  id="location"
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Pune"
                />
              </div>
              <div className="form-field">
                <label htmlFor="date">Date (optional)</label>
                <input
                  id="date"
                  type="date"
                  value={date}
                  min={today}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>
            </div>

            <button className="btn-search" type="submit" disabled={loading}>
              {loading ? 'Finding events…' : '🔍 Find Events'}
            </button>
          </form>
        </div>

        {error && <div className="error-banner">{error}</div>}

        {loading ? (
          <LoadingState />
        ) : searched && events.length > 0 ? (
          <>
            <div className="results-header">
              <span className="results-title">Recommended Events</span>
              <span className="results-count">{events.length} events found</span>
            </div>
            <EventGrid events={events} />
          </>
        ) : (
          <EmptyState
            searched={searched}
            interests={selectedInterests}
            location={location}
            date={date}
          />
        )}
      </>
    )
  }

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/register/:eventId" element={<RegistrationPage />} />
    </Routes>
  )
}

export default App
