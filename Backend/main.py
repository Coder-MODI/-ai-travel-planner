from fastapi import FastAPI,HTTPException
from pwdlib import PasswordHash
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from pydantic import EmailStr
import os
import psycopg
from dotenv import load_dotenv

load_dotenv()

# CODE: <---- SETTING UP CORS MIDDLE WARE SO THAT 3000 CAN SEND MESSAGE TO 8000---->

app=FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=['*'],
    allow_headers=['*'],
)

# Code:  <---- USER REGISTRATION ---->
class UserRegister(BaseModel):
    name: str
    email: EmailStr
    password: str


password_hash = PasswordHash.recommended()


def get_db_connection():
    conn = psycopg.connect(
        host = os.getenv("DB_HOST"),
        port = os.getenv("DB_PORT"),
        dbname = os.getenv("DB_NAME"),
        user = os.getenv("DB_USER"),
        password =  os.getenv("DB_PASSWORD")
        )
    return conn

def email_exists(email):
    conn = get_db_connection()
    try:
        with conn.cursor() as cursor: 
            cursor.execute(
                'Select id FROM users WHERE email = %s',
                (email,)
            )
            existing_user = cursor.fetchone()
            return existing_user is not None
    finally:
        conn.close()

@app.post("/register")
def register(user:UserRegister):
    if email_exists(user.email):
        raise HTTPException(
            status_code= 409,
            detail='Email already registered'
        )

    conn= get_db_connection()
    try:
        with conn.cursor() as cursor:
            hashed_password = password_hash.hash(user.password)
            cursor.execute(
                """
                INSERT INTO users (name,email,hashed_password)
                VALUES (%s, %s, %s)
                RETURNING id,name,email
                """,
                (user.name,user.email,hashed_password)
            )
            new_user = cursor.fetchone()
        conn.commit()
        return {
            'message': 'User registered successfully',
            'user': {
                'id': new_user[0],
                'name': new_user[1],
                'email':new_user[2]
            }
        }
    finally:
        conn.close()


# <---- USER LOGIN ---->

class Login(BaseModel):
    email: EmailStr
    password: str

def get_user_by_email(email):
    conn = get_db_connection()
    try:
        with conn.cursor() as cursor:
            cursor.execute(
                """
                SELECT id,name,email,hashed_password FROM users WHERE email = %s
                """,(email,)
            )
            user = cursor.fetchone()
            return user
    finally:
        conn.close()

@app.post('/login_detail')
def get_user(user:Login):
    existing_user = get_user_by_email(user.email)
    if existing_user is None:
        raise HTTPException(
            status_code= 401,
            detail = "Invalid email or password"
        )
    stored_password=  existing_user[3]
    if not password_hash.verify(user.password,stored_password):
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )
    return{
        'exists': True,
        'message': "Login successful",
        'user':{
            "id": existing_user[0],
            "name": existing_user[1],
            "email": existing_user[2]
        }
    }



# Code:  <---- MAIN FUNCTION OF THE APP ---->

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


    
    



