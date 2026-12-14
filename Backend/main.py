from fastapi import FastAPI,HTTPException
from pwdlib import PasswordHash
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import os
import psycopg

from dotenv import load_dotenv

app=FastAPI()
password_hash = PasswordHash.recommended()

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
        [
        {
            "day": 1,
            "activities": [
                {
                    'place': 'Jubliee Park',
                    'description': 'A famous tourist spot in Jamshedpur',
                    'duration': '1 pm to 2 pm',
                    'tickets_required': False
                },
                {
                    'place': 'Khaoo Gully',
                    'description': 'A famous food stree where all types of food available.',
                    'duration': '6 pm to 7 pm',
                    'tickets_required': False
                }]
        },
        {
            'day': 2,
            "activities": [
                            {
                                'place': 'PM mall',
                                'description': 'A famous shopping mall   Jamshedpur',
                                'duration': '1 pm to 2 pm',
                                'tickets_required': False
                            },
                            {
                                'place': 'Science City',
                                'description': 'A famous area to explore scientific places.',
                                'duration': '6 pm to 7 pm',
                                'tickets_required': True
                            }]
        }]
        }