
"use client";

import React, { useState } from "react";
import Link from "next/link";
import styles from "./page.module.css";
import { useRouter } from 'next/navigation';

export default function Signup() {
  const rout = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [message,setMessage] = useState(null);

  const handleSignup = async(e) => {
    e.preventDefault();
    setError("");

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // FastAPI registration will be connected here.
    
    const logindetails ={
        "name": name,
        "email": email,
        "password": confirmPassword
    };

    const url = 'http://127.0.0.1:8000/register';

    try{
        const response = await fetch(url,{
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(logindetails)
        });
        const recv_msg = await response.json();
        setMessage(recv_msg); 
        alert('Login Successful.')
        rout.push('/Login');

    }
    catch(error)
    {
        console.log("Error in receiving message.")
    }
  }

  return (
    <main className={styles.container}>

      <div className={styles.signupCard}>

        <Link href="/" className={styles.logo}>
          ✈ TravelAI
        </Link>

        <div className={styles.header}>
          <h1>Create Account</h1>
          <p>Start planning your next adventure with AI.</p>
        </div>

        <form onSubmit={handleSignup}>

          {/* Full Name */}
          <div className={styles.inputGroup}>
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
              required
            />
          </div>

          {/* Email */}
          <div className={styles.inputGroup}>
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </div>

          {/* Password */}
          <div className={styles.inputGroup}>
            <label htmlFor="password">Password</label>

            <div className={styles.passwordWrapper}>
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="new-password"
                minLength={8}
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className={styles.showButton}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div className={styles.inputGroup}>
            <label htmlFor="confirmPassword">
              Confirm Password
            </label>

            <div className={styles.passwordWrapper}>
              <input
                id="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Re-enter your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                autoComplete="new-password"
                required
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
                className={styles.showButton}
              >
                {showConfirmPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {error && (
            <p className={styles.error} role="alert">
              {error}
            </p>
          )}

          <button type="submit" className={styles.signupButton}>
            CREATE ACCOUNT
          </button>

        </form>

        <div className={styles.footer}>
          <p>
            Already have an account?{" "}
            <Link href="/Login">Login</Link>
          </p>
        </div>

      </div>

    </main>
  );
}
