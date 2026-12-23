"user client"

import Link from "next/link"

export default function Home()
{
  return (
    <div>
      <h1>Welcome to AI TRAVEL PLANNER</h1>
    

    <Link href = "/Login">
      <button>Login</button>
    </Link>

    </div>
  )
}