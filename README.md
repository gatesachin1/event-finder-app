# Event Finder App

A full-stack event recommendation web app for Pune — built with **React + Vite** on the frontend and **FastAPI** on the backend. Users pick their interests, optionally filter by date, and get a ranked list of relevant events with one-click registration.

---

## Features

- **Interest-based discovery** — select categories (Music, Sports, Tech, etc.) to get personalized event recommendations
- **Smart ranking engine** — events are scored by category match, tag overlap, date proximity, rating, free-event bonus, and location
- **Event registration** — fill in attendee details, choose ticket count, and receive a confirmed booking ID
- **Live API** — FastAPI backend with auto-generated Swagger docs at `/docs`

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, React Router 7, Vite 8 |
| Backend | FastAPI, Uvicorn, Pydantic v2 |
| Language | JavaScript (JSX), Python 3.11+ |

---

## Project Structure

```
event-finder-app/
├── backend/
│   ├── main.py               # FastAPI app, routes
│   ├── models.py             # Pydantic request/response models
│   ├── requirements.txt
│   ├── data/
│   │   └── events.py         # Static event dataset (Pune events)
│   └── services/
│       └── recommender.py    # Scoring & ranking algorithm
├── frontend/
│   ├── src/
│   │   ├── App.jsx           # Root component, search form
│   │   ├── api/events.js     # API client (fetch wrappers)
│   │   ├── components/
│   │   │   ├── InterestSelector.jsx
│   │   │   ├── EventGrid.jsx
│   │   │   ├── EventCard.jsx
│   │   │   ├── RegistrationPage.jsx
│   │   │   ├── LoadingState.jsx
│   │   │   └── EmptyState.jsx
│   │   └── styles/global.css
│   ├── package.json
│   └── vite.config.js
└── README.md
```

---

## Getting Started

### Prerequisites

- Python 3.11+
- Node.js 18+

### 1. Backend

```bash
cd backend
pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8000
```

API will be live at `http://localhost:8000`
Swagger docs at `http://localhost:8000/docs`

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

App will be live at `http://localhost:5173`

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/interests` | Returns all available event categories |
| `POST` | `/api/events/recommend` | Returns ranked events based on interests, location, date |
| `GET` | `/api/events/{event_id}` | Returns details for a single event |
| `POST` | `/api/events/register` | Registers an attendee and returns a booking confirmation |

### Example — Recommend Events

```http
POST /api/events/recommend
Content-Type: application/json

{
  "interests": ["Music", "Sports"],
  "location": "Pune",
  "date": "2026-04-20"
}
```

**Response**
```json
{
  "events": [...],
  "total": 8,
  "query_interests": ["Music", "Sports"],
  "query_location": "Pune",
  "query_date": "2026-04-20"
}
```

---

## Scoring Algorithm

Each event is scored at query time using a weighted formula:

| Signal | Points |
|---|---|
| Primary category match | +40 |
| Secondary tag match (per tag, capped at 40) | +20 |
| Exact date match | +15 |
| Within 3 days of requested date | +8 |
| Within 7 days of requested date | +3 |
| Rating bonus (0–10 scaled by 5-star rating) | up to +10 |
| Free event | +5 |
| Location match | +10 |

Events are sorted by score descending, with earliest date as a tiebreaker.

---

## Screenshots

| Home / Search | Event Results | Registration |
|---|---|---|
| Select interests + date | Ranked event cards with score | Booking form + confirmation |

---

## License

MIT
