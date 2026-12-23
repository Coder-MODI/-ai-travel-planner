"use client";
import Image from "next/image";
import { useState } from "react";
export default function Home() {

  const [destination,setDestination]= useState("");

  const[days,setDays]=useState("");

  const[submit,setSubmit]=useState(false);

  const[submitted_dest,setSubmitdest]= useState("");

  const[submitted_days,setSubmitday]=useState(0);

  const[data,setData]= useState(null);

  const[preference,setPreference]=useState("");

  const handlesubmit =async (event)=>{
    event.preventDefault();
    setSubmit(true);
    setSubmitday(days);
    setSubmitdest(destination);

    const userdata={"destination":destination,"days":days,"preference": preference};
    const url= 'http://127.0.0.1:8000/plan-trip';

    try{
      const response = await fetch(url,{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify(userdata)
      });
      const recv_data = await response.json();
      console.log(recv_data);
      setData(recv_data);
      
    }
    catch(error)
    {
      console.log("Error in posting");
    }
  }
  return (

    <form action="" onSubmit={handlesubmit}>

      <h1>Hello From Ai Travel Planner</h1>
      <br />

      <label htmlFor="destname">Where do you want to go?</label>
      <br />

      <input id="destname" onChange={(event)=>setDestination(event.target.value)} type="text" name="destname" placeholder="Enter destination."/>
      <br /> <br />

      <label htmlFor="days">For how many days?</label>
      <br />

      <input type="number" id="days" name="days" placeholder="Enter number of days" onChange={(event)=>setDays(event.target.value)} />

      <br />
      
      <label htmlFor="preference">What are your looking for in the trip?</label>
      <br />
      <input type="text" id="preference" name= "preference" placeholder="Enter your preference" onChange={(event)=>setPreference(event.target.value)} />
      <br /> <br />


      <button>Plan my schedule</button>
      <br />

      {
        submit &&
        (<>
            <p>
            Started Planning your schedule in {submitted_dest} for {submitted_days} days. <br />
            Here's your schedule: <br /> 
            </p>
      
      { 
        data && 
        <div>
        <p>
            Destination:{data.destination}, <br />
            Days:{data.days}, <br />
        </p>

            Itinerary:
              {
                data.itinerary.map((activity)=>(
                <div key={activity.day}>
                 <h3>Day {activity.day}</h3>
                     <ul>
                      {
                        activity.activities.map((place_desc)=>
                          <div key={place_desc.place}>
                            <li key={place_desc.place}>{place_desc.place}</li>
                            <li     >{place_desc.description}</li>
                            <li >{place_desc.duration}</li>
                            <li>{place_desc.tickets_required}</li>
                          </div>
                        )
                      }
                     </ul>
              </div>))
              };
        </div>
      }

    </>)}
    </form> 
);
}
