import { Link } from "react-router-dom";

const alerts = [
  {
    category: "PHISHING",
    level: "HIGH CAUTION",
    title: "Suspicious Bank Verification Messages",
    description:
      "Messages claiming that your bank account will be blocked unless you verify your details may be attempts to steal your banking information.",
    warning:
      "Be cautious of links requesting your account details, passwords, PINs or one-time codes.",
    action:
      "Contact your bank through its official website or verified phone number.",
  },
  {
    category: "INVESTMENT FRAUD",
    level: "HIGH CAUTION",
    title: "Guaranteed Investment Returns",
    description:
      "Fraudulent investment schemes may promise unusually high returns with little or no risk.",
    warning:
      "Be suspicious of guaranteed profits, pressure to invest quickly and unclear business models.",
    action:
      "Research the company and check its registration with the appropriate financial regulator.",
  },
  {
    category: "JOB SCAMS",
    level: "BE CAUTIOUS",
    title: "Fake Job Offers and Recruitment Fees",
    description:
      "Scammers may impersonate employers and offer attractive jobs to persuade applicants to pay fees or disclose personal information.",
    warning:
      "Unexpected job offers requiring payment before employment deserve careful scrutiny.",
    action:
      "Verify vacancies through the employer's official careers page.",
  },
  {
    category: "IMPERSONATION",
    level: "BE CAUTIOUS",
    title: "Messages From Impersonated Contacts",
    description:
      "Someone may pretend to be a friend, relative, manager or public official to request urgent money transfers.",
    warning:
      "Urgency, secrecy and unexpected payment requests are important warning signs.",
    action:
      "Verify the request using a separate, trusted communication channel.",
  },
];

function ScamAlerts() {
  return (
    <main className="subpage alerts-page">
      <Link to="/" className="back-link">
        ← Back to Home
      </Link>

      <section className="subpage-header">
        <span className="subpage-label">STAY INFORMED · STAY PROTECTED</span>

        <h1>Scam Alerts and Fraud Warnings</h1>

        <p>
          Understand common fraud tactics, recognise warning signs
          and learn practical ways to protect yourself.
        </p>
      </section>

      <section className="alerts-intro">
        <h2>Know the warning signs</h2>
        <p>
          Awareness can help you pause, verify information and
          avoid making decisions under pressure.
        </p>
      </section>

      <section className="alerts-grid">
        {alerts.map((alert, index) => (
          <article className="alert-card" key={alert.title}>
            <div className="alert-card-top">
              <span className="alert-category">
                {alert.category}
              </span>

              <span className="alert-level">
                {alert.level}
              </span>
            </div>

            <span className="alert-number">
              WARNING 0{index + 1}
            </span>

            <h2>{alert.title}</h2>

            <p>{alert.description}</p>

            <div className="alert-warning">
              <strong>Warning signs</strong>
              <p>{alert.warning}</p>
            </div>

            <div className="alert-action">
              <strong>What you can do</strong>
              <p>{alert.action}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="alerts-footer">
        <h2>Something suspicious caught your attention?</h2>

        <p>
          Examine suspicious content using the ScamShield checker.
        </p>

        <Link to="/scam-checker" className="button button-primary">
          Check Something Suspicious →
        </Link>
      </section>

      <p className="subpage-disclaimer">
        These are educational fraud-warning examples, not verified
        live incidents or confirmed reports. Always verify information
        through trusted official sources.
      </p>
    </main>
  );
}

export default ScamAlerts;