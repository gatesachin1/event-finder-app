from datetime import date as Date
from models import Event, RecommendRequest

PRIMARY_MATCH_SCORE = 40.0
SECONDARY_MATCH_SCORE = 20.0
MAX_SECONDARY_SCORE = 40.0
EXACT_DATE_BONUS = 15.0
NEAR_3_DAY_BONUS = 8.0
NEAR_7_DAY_BONUS = 3.0
RATING_MAX_BONUS = 10.0
FREE_EVENT_BONUS = 5.0
LOCATION_MATCH_BONUS = 10.0


def _date_bonus(event_date_str: str, query_date_str: str) -> float:
    try:
        event_date = Date.fromisoformat(event_date_str)
        query_date = Date.fromisoformat(query_date_str)
        diff = abs((event_date - query_date).days)
        if diff == 0:
            return EXACT_DATE_BONUS
        if diff <= 3:
            return NEAR_3_DAY_BONUS
        if diff <= 7:
            return NEAR_7_DAY_BONUS
        return 0.0
    except ValueError:
        return 0.0


def score_and_rank(events: list[dict], request: RecommendRequest) -> list[Event]:
    interests_lower = [i.lower() for i in request.interests]
    scored: list[Event] = []

    for raw in events:
        event = Event(**raw)
        score = 0.0

        if interests_lower:
            # Primary category match
            if event.category.lower() in interests_lower:
                score += PRIMARY_MATCH_SCORE

            # Secondary tags match (capped)
            secondary = sum(
                SECONDARY_MATCH_SCORE
                for tag in event.tags
                if tag.lower() in interests_lower
            )
            score += min(secondary, MAX_SECONDARY_SCORE)

            # Skip events with zero interest match
            if score == 0.0:
                continue

        # Date proximity bonus
        if request.date:
            score += _date_bonus(event.date, request.date)

        # Rating bonus (0–10 pts)
        score += (event.rating / 5.0) * RATING_MAX_BONUS

        # Free event bonus
        if event.is_free:
            score += FREE_EVENT_BONUS

        # Location match bonus
        if event.location.lower() == request.location.lower():
            score += LOCATION_MATCH_BONUS

        event.score = round(score, 2)
        scored.append(event)

    # If no interests selected, score all events by rating + free bonus
    if not interests_lower:
        for event in scored:
            event.score = round(
                (event.rating / 5.0) * RATING_MAX_BONUS
                + (FREE_EVENT_BONUS if event.is_free else 0.0)
                + LOCATION_MATCH_BONUS,
                2,
            )

    # Sort: highest score first, then earliest date as tiebreaker
    scored.sort(key=lambda e: (-e.score, e.date))
    return scored
