"use client"
import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>

      {/* Navigation Bar */}
      <nav className={styles.navbar}>
        <Link href="/" className={styles.logo}>
          <span>✈</span> TravelAI
        </Link>

        <div className={styles.navLinks}>
          <a href="#features">Features</a>
          <a href="#about">About</a>
        </div>

        <div className={styles.navButtons}>
          <Link href="/Login" className={styles.login}>
            Login
          </Link>

          <Link href="/Signup" className={styles.signup}>
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>

          <span className={styles.tag}>
            YOUR PERSONAL AI TRAVEL COMPANION
          </span>

          <h1>
            Explore More.
            <br />
            <span>Worry Less.</span>
          </h1>

          <p>
            Discover destinations, create personalised itineraries,
            and plan your next adventure effortlessly with the power
            of Artificial Intelligence.
          </p>

          <div className={styles.heroButtons}>
            <Link href="/Login" className={styles.primaryButton}>
              Start Planning →
            </Link>

            <a href="#features" className={styles.secondaryButton}>
              Explore Features
            </a>
          </div>

          <div className={styles.heroNote}>
            ✨ Your journey, intelligently planned.
          </div>

        </div>
      </section>

      {/* Features Section */}
      <section id="features" className={styles.features}>

        <div className={styles.sectionHeading}>
          <span>WHY TRAVELAI?</span>
          <h2>Travel Planning, Reimagined.</h2>
          <p>
            Everything you need to turn your travel ideas into
            unforgettable experiences.
          </p>
        </div>

        <div className={styles.featureGrid}>

          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>🤖</div>
            <h3>AI-Powered Planning</h3>
            <p>
              Get personalised travel itineraries based on your
              destination, duration and preferences.
            </p>
          </div>

          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>🗺️</div>
            <h3>Discover Places</h3>
            <p>
              Explore attractions, hidden gems and interesting
              destinations for your next adventure.
            </p>
          </div>

          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>📅</div>
            <h3>Smart Itineraries</h3>
            <p>
              Organise your journey day by day with a structured
              and easy-to-follow travel plan.
            </p>
          </div>

        </div>
      </section>

      {/* About Section */}
      <section id="about" className={styles.about}>
        <div>
          <span>TRAVEL SMARTER</span>
          <h2>Your next adventure starts here.</h2>
          <p>
            Spend less time researching and more time exploring.
            Let AI help you create a travel experience that matches
            your interests and schedule.
          </p>

          <Link href="/Login" className={styles.primaryButton}>
            Plan Your Journey →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <h3>✈ TravelAI</h3>
        <p>Making every journey easier, one plan at a time.</p>
        <p>© 2026 TravelAI. All rights reserved.</p>
      </footer>

    </main>
  );
}
