from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import os
from dotenv import load_dotenv
from google import genai

load_dotenv()
client = genai.Client(api_key = os.getenv("GEMINI_API_KEY"))

response = client.models.generate_content(
    model="gemini-3.8-flash",
    contents = "Say hello to my AI travel planner."
)
print(response.text)
app=FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=['*'],
    allow_headers=['*'],
)

class TripDetails(BaseModel):
    destination:str
    days:int
    preference: str
    

@app.get("/")
def home():
    return {"message": "Hello from Travel Planner Backend"}

@app.post("/plan-trip")
def plan_trip(trip:TripDetails):
    prompt=f"""
    Create an itinerary for a trip with following details:
    Destination: {trip.destination},
    Duration: {trip.days} days,
    Preference: {trip.preference}
    """
    print(prompt)
    return {
        "destination":trip.destination,
        "days": trip.days,
        "preference":trip.preference,
        'itinerary':
        [{
            "day": 1,
            "activities": ['Visit Jubliee Park', 'Visit Church']
        },
        {
            'day': 2,
            'activities':['Visit park', 'Visit school']
        }]
        }