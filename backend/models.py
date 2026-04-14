from pydantic import BaseModel


class RecommendRequest(BaseModel):
    interests: list[str] = []
    location: str = "Pune"
    date: str | None = None


class Event(BaseModel):
    id: int
    name: str
    category: str
    tags: list[str]
    date: str
    time: str
    venue: str
    location: str
    price: float
    is_free: bool
    rating: float
    description: str
    image_emoji: str
    score: float = 0.0


class RecommendResponse(BaseModel):
    events: list[Event]
    total: int
    query_interests: list[str]
    query_location: str
    query_date: str | None


class InterestsResponse(BaseModel):
    categories: list[str]
    total: int


class RegistrationRequest(BaseModel):
    event_id: int
    name: str
    email: str
    phone: str
    tickets: int = 1
    requirements: str = ""


class RegistrationResponse(BaseModel):
    booking_id: str
    event_id: int
    event_name: str
    event_date: str
    event_time: str
    event_venue: str
    attendee_name: str
    attendee_email: str
    attendee_phone: str
    tickets: int
    price_per_ticket: float
    total_price: float
    is_free: bool
    status: str
