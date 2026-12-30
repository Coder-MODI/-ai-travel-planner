
"use client";

import React, { useState } from "react";
import Link from "next/link";
import styles from "./page.module.css";
import {useRouter} from 'next/navigation';

export default function Login() {
  const rout = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");

  const handleLogin= async(e) =>
  {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    // Backend authentication will be connected here.
    const login_details= {
      "email": email.trim(),
      "password": password
    };

    const url = 'http://127.0.0.1:8000/login_detail'

    try{
      const response = await fetch(url,{
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(login_details)
      });

      const recv_msg = await response.json();
      console.log(recv_msg);
      if (recv_msg.exists)
      {
        alert('Login Successful.');
        rout.push('/Main_app');
      }
    }
    catch(error)
    {
      console.log("Error in recieving msg.");
    }


  }

  return (
    <main className={styles.container}>
      <section className={styles.loginCard}>

        <div className={styles.header}>
          <h1>Welcome Back!</h1>
          <p>Sign in to continue your travel journey.</p>
        </div>

        <form onSubmit={handleLogin}>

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

          <div className={styles.inputGroup}>
            <label htmlFor="password">Password</label>

            <div className={styles.passwordWrapper}>
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                className={styles.showButton}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <div className={styles.options}>
            <label className={styles.remember}>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              Remember me
            </label>

            <Link href="/forgot-password">
              Forgot password?
            </Link>
          </div>

          {error && (
            <p className={styles.error} role="alert">
              {error}
            </p>
          )}

          <button type="submit" className={styles.loginButton}>
            LOG IN
          </button>

        </form>

        <div className={styles.footer}>
          <p>
            Don't have an account?
            {" "}
            <Link href="/Signup">Sign Up</Link>
          </p>
        </div>

      </section>
    </main>
  );
}
