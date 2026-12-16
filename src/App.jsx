import { useState } from "react";
import { Link } from "react-router-dom";
import "./App.css";

const features = [
  {
    icon: "⌕",
    title: "Intelligent Scam Checker",
    description:
      "Examine suspicious links, messages, emails and phone numbers before taking action.",
    tag: "DETECTION",
    link: "/scam-checker",
  },
  {
    icon: "◈",
    title: "Scam Intelligence",
    description:
      "Explore organised fraud intelligence and learn about emerging scam patterns.",
    tag: "INTELLIGENCE",
    link: "/scam-intelligence",
  },
  {
    icon: "⚑",
    title: "Report a Scam",
    description:
      "Share suspicious activity so it can be reviewed and help inform others.",
    tag: "COMMUNITY",
    link: "/report-scam",
  },
  {
    icon: "◉",
    title: "Scam Alerts",
    description:
      "Learn about important fraud warnings and suspicious campaigns.",
    tag: "AWARENESS",
    link: "/scam-alerts",
  },
  {
    icon: "▤",
    title: "Awareness Academy",
    description:
      "Build practical knowledge to recognise manipulation and digital deception.",
    tag: "EDUCATION",
    link: "/academy",
  },
  {
    icon: "♡",
    title: "Victim Support",
    description:
      "Find practical guidance on what to do if you have encountered fraud.",
    tag: "SUPPORT",
    link: "/victim-support",
  },
];

const steps = [
  {
    number: "01",
    title: "Submit",
    description:
      "Share a suspicious link, message, email or phone number for assessment.",
  },
  {
    number: "02",
    title: "Understand",
    description:
      "Review the available indicators, evidence and reasons for concern.",
  },
  {
    number: "03",
    title: "Protect",
    description:
      "Use practical guidance to make safer and more informed decisions.",
  },
];

function Navbar() {
  return (
    <header className="navbar">
      <a
        className="brand"
        href="#home"
        aria-label="ScamShield home"
      >
        <span className="brand-icon">S</span>

        <span className="brand-copy">
          <strong>ScamShield</strong>
          <small>BY LIFEGUARD INTELLIGENCE</small>
        </span>
      </a>

      <nav className="nav-links" aria-label="Main navigation">
        <a href="#home">Home</a>
        <a href="#features">Features</a>
        <a href="#how-it-works">How it works</a>
        <a href="#academy">Academy</a>
      </nav>

      <div className="nav-actions">
        <Link className="login-link" to="/login">
          Log in
        </Link>

        <Link
          className="button button-primary nav-button"
          to="/scam-checker"
        >
          Check for scams <span>↗️</span>
        </Link>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-glow hero-glow-one" />
      <div className="hero-glow hero-glow-two" />

      <div className="hero-content">
        <div className="eyebrow">
          <span className="status-dot" />
          INTELLIGENCE-POWERED FRAUD PROTECTION
        </div>

        <h1>
          Don't let fraud
          <span>catch you off guard.</span>
        </h1>

        <p className="hero-description">
          Make smarter decisions online. Check suspicious messages,
          understand fraud risks and learn how to protect yourself
          with ScamShield.
        </p>

        <div className="hero-actions">
          <Link to="/scam-checker" className="button button-primary">
            Check something suspicious <span>→</span>
          </Link>

          <a href="#how-it-works" className="button button-secondary">
            Discover how it works
          </a>
        </div>

        <div className="hero-note">
          <span className="mini-shield">✦</span>
          <span>Knowledge is your first line of defence.</span>
          <strong>Stay one step ahead.</strong>
        </div>
      </div>

      <div
        className="hero-visual"
        aria-label="Digital protection illustration"
      >
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />

        <div className="shield-illustration">
          <div className="shield-inner">
            <span>✓</span>
          </div>
        </div>

        <div className="floating-card floating-card-top">
          <span className="floating-icon green-icon">✓</span>
          <div>
            <strong>Stay informed</strong>
            <small>Verify before you trust</small>
          </div>
        </div>

        <div className="floating-card floating-card-bottom">
          <span className="floating-icon blue-icon">⌕</span>
          <div>
            <strong>Think. Check. Protect.</strong>
            <small>Make safer digital decisions</small>
          </div>
        </div>

        <div className="visual-caption">
          YOUR DIGITAL SAFETY MATTERS
        </div>
      </div>
    </section>
  );
}

function CheckerIntroduction() {
  return (
    <section className="checker-section section" id="checker">
      <div className="section-heading">
        <div className="eyebrow">
          <span className="status-dot" />
          YOUR FIRST LINE OF DEFENCE
        </div>

        <h2>Something doesn't look right?</h2>

        <p>
          Check suspicious links, messages, emails and phone numbers
          before you click, reply, pay or share personal information.
        </p>

        <Link to="/scam-checker" className="button button-primary">
          Open Scam Checker <span>→</span>
        </Link>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section className="features-section section" id="features">
      <div className="section-heading">
        <div className="eyebrow">
          <span className="status-dot" />
          ONE PLATFORM. MULTIPLE LAYERS OF PROTECTION.
        </div>

        <h2>Protection begins with awareness.</h2>

        <p>
          Tools and knowledge designed to help people recognise,
          understand and respond to fraud.
        </p>
      </div>

      <div className="features-grid">
        {features.map((feature, index) => (
          <article className="feature-card" key={feature.title}>
            <div className="feature-card-top">
              <span className="feature-icon">{feature.icon}</span>
              <span className="feature-number">
                0{index + 1}
              </span>
            </div>

            <span className="feature-tag">{feature.tag}</span>

            <h3>{feature.title}</h3>

            <p>{feature.description}</p>

            <Link to={feature.link} className="feature-link">
              Explore feature <span>↗️</span>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="how-section section" id="how-it-works">
      <div className="how-intro">
        <div className="eyebrow">
          <span className="status-dot" />
          SIMPLE. INFORMATIVE. PRACTICAL.
        </div>

        <h2>Three steps towards safer decisions.</h2>

        <p>
          You don't need to be a cybersecurity expert to become
          more aware of digital threats.
        </p>

        <Link to="/scam-checker" className="button button-primary">
          Start with a check <span>→</span>
        </Link>
      </div>

      <div className="steps-list">
        {steps.map((step) => (
          <article className="step-card" key={step.number}>
            <span className="step-number">{step.number}</span>

            <div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>

            <span className="step-arrow">↗️</span>
          </article>
        ))}
      </div>
    </section>
  );
}

function Academy() {
  return (
    <section className="academy-section section" id="academy">
      <div className="academy-panel">
        <div className="academy-content">
          <div className="eyebrow">
            <span className="status-dot" />
            KNOWLEDGE IS PROTECTION
          </div>

          <h2>Become harder to deceive.</h2>

          <p>
            Explore practical learning resources about phishing,
            investment fraud, fake job offers, impersonation and
            other common forms of deception.
          </p>

          <Link to="/academy" className="button button-primary">
            Explore the Academy <span>→</span>
          </Link>
        </div>

        <div className="academy-art">
          <div className="academy-orbit">
            <span className="academy-book">▤</span>
            <span className="academy-spark">✦</span>
            <span className="academy-spark second-spark">✧</span>
          </div>

          <span className="academy-art-label">
            LEARN · RECOGNISE · PROTECT
          </span>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer-main">
        <a className="brand footer-brand" href="#home">
          <span className="brand-icon">S</span>

          <span className="brand-copy">
            <strong>ScamShield</strong>
            <small>BY LIFEGUARD INTELLIGENCE</small>
          </span>
        </a>

        <p>
          Helping people make safer digital decisions through
          intelligence, awareness and education.
        </p>

        <a className="footer-top-link" href="#home">
          Back to top ↑
        </a>
      </div>

      <div className="footer-bottom">
        <span>
          ©️ {new Date().getFullYear()} ScamShield. All rights reserved.
        </span>

        <span>Detect. Understand. Prevent. Protect.</span>
      </div>
    </footer>
  );
}

function App() {
  return (
    <div className="app-shell">
      <div className="announcement-bar">
        <span>✦</span>
        Your safety starts with awareness. Think before you trust.
      </div>

      <Navbar />

      <main>
        <Hero />
        <CheckerIntroduction />
        <Features />
        <HowItWorks />
        <Academy />
      </main>

      <Footer />
    </div>
  );
}

export default App;