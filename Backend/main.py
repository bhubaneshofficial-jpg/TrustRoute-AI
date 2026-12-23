from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import requests

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class LocationRequest(BaseModel):
    lat: float
    lon: float

class PayoutRequest(BaseModel):
    userId: str
    conditionType: str

class TrustScoreRequest(BaseModel):
    income: int = 3000
    city: str = ""
    platform: str = ""

class FraudCheckRequest(BaseModel):
    trustScore: int
    conditionType: str


def get_region_name(lat: float, lon: float) -> str:
    try:
        url = "https://nominatim.openstreetmap.org/reverse"
        params = {
            "format": "json",
            "lat": lat,
            "lon": lon,
            "zoom": 18,
            "addressdetails": 1
        }
        headers = {
            "User-Agent": "TrustRoute-AI/1.0"
        }

        response = requests.get(url, params=params, headers=headers, timeout=10)
        response.raise_for_status()
        data = response.json()

        address = data.get("address", {})

        area = (
            address.get("suburb")
            or address.get("neighbourhood")
            or address.get("city_district")
            or address.get("city")
            or address.get("town")
            or address.get("village")
            or address.get("state_district")
            or address.get("state")
            or "Unknown Region"
        )

        city = (
            address.get("city")
            or address.get("town")
            or address.get("village")
            or address.get("state")
            or ""
        )

        if city and city.lower() != area.lower():
            return f"{area}, {city}"

        return area

    except Exception as e:
        print("Reverse geocoding error:", e)
        return "Unknown Region"


def detect_condition(lat: float, lon: float) -> dict:
    # Demo logic for hackathon
    # You can adjust ranges later if needed
    if lat > 18 and lon > 72:
        return {
            "conditionType": "pollution",
            "message": "High Pollution detected"
        }
    elif lat > 20:
        return {
            "conditionType": "rain",
            "message": "Heavy Rain detected"
        }
    elif lon < 75:
        return {
            "conditionType": "curfew",
            "message": "Curfew / restricted movement detected"
        }
    else:
        return {
            "conditionType": "clear",
            "message": "No major disruption detected"
        }


@app.get("/")
def home():
    return {"message": "TrustRoute-AI backend running"}


@app.post("/check-condition")
def check_condition(data: LocationRequest):
    region_name = get_region_name(data.lat, data.lon)
    condition = detect_condition(data.lat, data.lon)

    return {
        "city": region_name,
        "message": condition["message"],
        "conditionType": condition["conditionType"]
    }


@app.post("/calculate-payout")
def calculate_payout(data: PayoutRequest):
    payout_map = {
        "pollution": {"loss": 1500, "payout": 1500},
        "rain": {"loss": 1000, "payout": 900},
        "curfew": {"loss": 2000, "payout": 1800},
        "outage": {"loss": 1200, "payout": 1000},
        "clear": {"loss": 0, "payout": 0}
    }

    return payout_map.get(data.conditionType, {"loss": 0, "payout": 0})


@app.post("/trust-score")
def trust_score(data: TrustScoreRequest):
    score = 80

    if data.income > 5000:
        score += 5

    if data.platform.lower() in ["zomato", "swiggy", "blinkit", "zepto"]:
        score += 5

    if data.city:
        score += 5

    return {"trustScore": min(score, 100)}


@app.post("/fraud-check")
def fraud_check(data: FraudCheckRequest):
    if data.trustScore >= 85 and data.conditionType != "clear":
        return {
            "fraudRisk": "Low",
            "decision": "Claim Approved"
        }
    elif data.trustScore >= 70:
        return {
            "fraudRisk": "Medium",
            "decision": "Manual Review"
        }
    else:
        return {
            "fraudRisk": "High",
            "decision": "Claim Flagged"
        }