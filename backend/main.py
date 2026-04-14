import uuid
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from models import RecommendRequest, RecommendResponse, InterestsResponse, RegistrationRequest, RegistrationResponse
from data.events import ALL_EVENTS
from services.recommender import score_and_rank

app = FastAPI(title="Event Recommender API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173", "http://localhost:5174"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/interests", response_model=InterestsResponse)
def get_interests():
    categories = sorted({event["category"] for event in ALL_EVENTS})
    return InterestsResponse(categories=categories, total=len(categories))


@app.post("/api/events/recommend", response_model=RecommendResponse)
def recommend_events(request: RecommendRequest):
    ranked = score_and_rank(ALL_EVENTS, request)
    return RecommendResponse(
        events=ranked,
        total=len(ranked),
        query_interests=request.interests,
        query_location=request.location,
        query_date=request.date,
    )


@app.get("/api/events/{event_id}")
def get_event(event_id: int):
    event = next((e for e in ALL_EVENTS if e["id"] == event_id), None)
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")
    return event


@app.post("/api/events/register", response_model=RegistrationResponse)
def register_for_event(request: RegistrationRequest):
    event = next((e for e in ALL_EVENTS if e["id"] == request.event_id), None)
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")
    if request.tickets < 1 or request.tickets > 10:
        raise HTTPException(status_code=400, detail="Tickets must be between 1 and 10")

    total = event["price"] * request.tickets
    booking_id = "EVT-" + uuid.uuid4().hex[:8].upper()

    return RegistrationResponse(
        booking_id=booking_id,
        event_id=event["id"],
        event_name=event["name"],
        event_date=event["date"],
        event_time=event["time"],
        event_venue=event["venue"],
        attendee_name=request.name,
        attendee_email=request.email,
        attendee_phone=request.phone,
        tickets=request.tickets,
        price_per_ticket=event["price"],
        total_price=total,
        is_free=event["is_free"],
        status="confirmed",
    )


@app.get("/")
def root():
    return {"message": "Event Recommender API is running. Visit /docs for API reference."}
