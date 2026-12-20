from fastapi import FastAPI,HTTPException
from pwdlib import PasswordHash
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from pydantic import EmailStr
import os
import psycopg

from dotenv import load_dotenv

load_dotenv()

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


class UserRegister(BaseModel):
    name: str
    email: EmailStr
    password: str


def get_db_connection():
    conn = psycopg.connect(
        host = os.getenv("DB_HOST"),
        port = os.getenv("DB_PORT"),
        dbname = os.getenv("DB_NAME"),
        user = os.getenv("DB_USER"),
        password =  os.getenv("DB_PASSWORD")
        )
    return conn

@app.post("/check-email")
def check_email(user: UserRegister):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute(
        'Select id FROM users WHERE email = %s',
        (user.email,)
    )
    existing_user = cursor.fetchone()
    cursor.close()
    conn.close()
    if existing_user:
        return {'message': 'Email already registerd'}
    return {'message': 'Email is available'}



@app.post("/register")

def register(user: UserRegister):
    print(user.name)
