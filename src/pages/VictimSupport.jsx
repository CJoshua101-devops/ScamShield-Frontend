import React from "react";
import { Link } from "react-router-dom";

function VictimSupport() {
  const supportSteps = [
    {
      number: "01",
      category: "FINANCIAL SECURITY",
      title: "Contact your bank immediately",
      description:
        "If you transferred money, contact your bank or payment provider immediately. Ask whether the transaction can be stopped, reversed or investigated.",
      icon: "🏦",
    },
    {
      number: "02",
      category: "ACCOUNT PROTECTION",
      title: "Secure your accounts",
      description:
        "If someone accessed your account, change your passwords, enable two-factor authentication and secure any affected accounts.",
      icon: "🔐",
    },
    {
      number: "03",
      category: "EVIDENCE COLLECTION",
      title: "Preserve your evidence",
      description:
        "Keep transaction references, screenshots, emails, messages, phone numbers and other relevant evidence.",
      icon: "📁",
    },
    {
      number: "04",
      category: "INCIDENT REPORTING",
      title: "Report the incident",
      description:
        "Report the incident to the appropriate financial institution, platform or law enforcement authority in your country.",
      icon: "🛡️",
    },
    {
      number: "05",
      category: "FUTURE PROTECTION",
      title: "Watch out for recovery scams",
      description:
        "Be careful of people promising guaranteed recovery of lost money in exchange for an upfront payment.",
      icon: "⚠️",
    },
  ];

  return (
    <div className="app-shell">
      <header className="navbar">
        <Link className="brand" to="/">
          <span className="brand-icon">S</span>
          <span className="brand-copy">
            <strong>ScamShield</strong>
            <small>BY LIFEGUARD INTELLIGENCE</small>
          </span>
        </Link>

        <Link className="button button-primary" to="/">
          ← Back to Home
        </Link>
      </header>

      <main className="victim-support-page">

        {/* HERO SECTION */}
        <section className="victim-hero">
          <div className="victim-hero-content">
            <div className="eyebrow">
              <span className="status-dot" />
              YOU ARE NOT ALONE
            </div>

            <h1>
              Victim Support
              <span> Centre.</span>
            </h1>

            <p className="victim-intro">
              Encountered fraud or suspicious activity?
              Take a breath. You can take practical steps
              to protect yourself, secure your accounts
              and respond with confidence.
            </p>

            <div className="victim-hero-actions">
              <a href="#support-steps" className="button button-primary">
                View safety steps →
              </a>

              <Link to="/report-scam" className="button button-secondary">
                Report a Scam
              </Link>
            </div>
          </div>

          <div className="victim-hero-visual" aria-hidden="true">
            <div className="victim-shield">
              <span>✓</span>
            </div>
            <div className="victim-visual-caption">
              <strong>Your safety matters.</strong>
              <small>Stay alert. Stay protected.</small>
            </div>
          </div>
        </section>

        {/* SECURITY WARNING */}
        <section className="support-warning">
          <div className="warning-icon">!</div>

          <div>
            <strong>Important Security Reminder</strong>
            <p>
              Never share your passwords, PINs, banking security
              codes or one-time passwords with anyone claiming
              to help you. ScamShield will never ask you for them.
            </p>
          </div>
        </section>

        {/* SUPPORT STEPS */}
        <section className="support-content" id="support-steps">
          <div className="support-section-heading">
            <span className="subpage-label">
              YOUR NEXT STEPS
            </span>

            <h2>What should you do next?</h2>

            <p>
              If you have experienced fraud, these practical
              actions can help you respond safely and quickly.
            </p>
          </div>

          <div className="support-steps">
            {supportSteps.map((step) => (
              <article
                className="support-step-card"
                key={step.number}
              >
                <div className="support-card-top">
                  <span className="step-number">
                    {step.number}
                  </span>

                  <span className="support-step-icon">
                    {step.icon}
                  </span>
                </div>

                <span className="support-category">
                  {step.category}
                </span>

                <h3>{step.title}</h3>

                <p>{step.description}</p>

                <div className="support-card-line" />
              </article>
            ))}
          </div>
        </section>

        {/* FINAL SUPPORT SECTION */}
        <section className="support-footer">
          <div>
            <span className="subpage-label">
              LIFEGUARD INTELLIGENCE
            </span>

            <h2>You don't have to face fraud alone.</h2>

            <p>
              Continue learning how to recognise online threats,
              report suspicious activity and make safer digital
              decisions.
            </p>

            <div className="support-footer-actions">
              <Link to="/report-scam" className="button button-primary">
                Report a Scam →
              </Link>

              <Link to="/" className="button button-secondary">
                Back to ScamShield Home
              </Link>
            </div>
          </div>
        </section>

        <p className="support-disclaimer">
          ScamShield provides educational guidance and general
          safety information. It does not replace professional
          legal, financial or law-enforcement assistance.
        </p>

      </main>
    </div>
  );
}

export default VictimSupport;