import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import "./ScamIntelligence.css";

const intelligenceReports = [
  {
    id: 1,
    title: "Investment and Ponzi Scheme Warning",
    category: "Investment Fraud",
    status: "Under review",
    description:
      "Learn how fraudulent investment schemes use unrealistic returns and pressure tactics to attract victims.",
    indicators: ["Guaranteed profits", "Urgent deposits", "Unclear business model"],
  },
  {
    id: 2,
    title: "Employment Recruitment Fraud",
    category: "Employment Fraud",
    status: "Educational alert",
    description:
      "Understand warning signs associated with fake recruitment offers and requests for upfront payments.",
    indicators: ["Upfront recruitment fees", "Unverified employer", "Unrealistic salary"],
  },
  {
    id: 3,
    title: "Phishing and Account Impersonation",
    category: "Phishing",
    status: "Educational alert",
    description:
      "Discover how deceptive messages imitate trusted organisations to obtain personal information.",
    indicators: ["Suspicious links", "Urgent account warnings", "Requests for passwords"],
  },
  {
    id: 4,
    title: "Online Shopping Fraud",
    category: "Shopping Fraud",
    status: "Under review",
    description:
      "Explore common warning signs associated with fake online stores and suspicious payment requests.",
    indicators: ["Unusual discounts", "No verified contact details", "Unprotected payments"],
  },
];

const categories = [
  "All Categories",
  "Investment Fraud",
  "Employment Fraud",
  "Phishing",
  "Shopping Fraud",
];

function ScamIntelligence() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Categories");

  const filteredReports = useMemo(() => {
    return intelligenceReports.filter((report) => {
      const matchesCategory =
        activeCategory === "All Categories" ||
        report.category === activeCategory;

      const searchableText = [
        report.title,
        report.category,
        report.description,
        ...report.indicators,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchableText.includes(
        searchTerm.toLowerCase()
      );

      return matchesCategory && matchesSearch;
    });
  }, [searchTerm, activeCategory]);

  return (
    <div className="intelligence-page">
      <header className="intelligence-header">
        <Link to="/" className="intelligence-brand">
          <span className="intelligence-brand-icon">🛡️</span>
          <span>
            <strong>ScamShield</strong>
            <small>BY LIFEGUARD INTELLIGENCE</small>
          </span>
        </Link>

        <nav className="intelligence-nav">
          <Link to="/">Home</Link>
          <Link to="/report-scam">Report a Scam</Link>
          <Link to="/victim-support">Victim Support</Link>
        </nav>
      </header>

      <main>
        <section className="intelligence-hero">
          <span className="intelligence-eyebrow">
            <span className="intelligence-live-dot"></span>
            FRAUD AWARENESS AND INTELLIGENCE
          </span>

          <h1>
            Understand threats.
            <br />
            <span>Make safer decisions.</span>
          </h1>

          <p>
            Explore fraud patterns, understand warning signs and
            learn how to protect yourself against digital deception.
          </p>

          <div className="intelligence-hero-actions">
            <a href="#intelligence-search" className="intelligence-primary-btn">
              Explore Intelligence →
            </a>

            <Link to="/report-scam" className="intelligence-secondary-btn">
              Report Suspicious Activity
            </Link>
          </div>
        </section>

        <section className="intelligence-content">
          <div className="intelligence-section-heading">
            <div>
              <span className="intelligence-label">THREAT KNOWLEDGE</span>
              <h2>Explore Fraud Intelligence</h2>
              <p>
                Search educational reports and learn about common
                fraud techniques.
              </p>
            </div>

            <span className="intelligence-report-count">
              {filteredReports.length} results
            </span>
          </div>

          <div
            className="intelligence-search"
            id="intelligence-search"
          >
            <span>⌕</span>
            <input
              type="search"
              placeholder="Search fraud patterns, categories or warning signs..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>

          <div className="intelligence-filters">
            {categories.map((category) => (
              <button
                key={category}
                className={
                  activeCategory === category ? "active" : ""
                }
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="intelligence-grid">
            {filteredReports.length > 0 ? (
              filteredReports.map((report) => (
                <article className="intelligence-card" key={report.id}>
                  <div className="intelligence-card-top">
                    <span className="intelligence-card-icon">◈</span>
                    <span className="intelligence-status">
                      {report.status}
                    </span>
                  </div>

                  <span className="intelligence-category">
                    {report.category}
                  </span>

                  <h3>{report.title}</h3>

                  <p>{report.description}</p>

                  <div className="intelligence-indicators">
                    <strong>Warning signs to understand</strong>
                    <ul>
                      {report.indicators.map((indicator) => (
                        <li key={indicator}>{indicator}</li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to="/report-scam"
                    className="intelligence-card-link"
                  >
                    Report a similar concern →
                  </Link>
                </article>
              ))
            ) : (
              <div className="intelligence-empty">
                <h3>No matching intelligence found</h3>
                <p>
                  Try another search term or select a different category.
                </p>
                <button
                  onClick={() => {
                    setSearchTerm("");
                    setActiveCategory("All Categories");
                  }}
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </section>

        <section className="intelligence-disclaimer">
          <span>ⓘ</span>
          <div>
            <strong>Important information</strong>
            <p>
              These are illustrative educational examples, not verified
              live scam reports. A warning sign alone does not prove
              that a person, business or website is fraudulent.
              All future intelligence records will require appropriate
              evidence assessment and review.
            </p>
          </div>
        </section>

        <section className="intelligence-support">
          <div>
            <span className="intelligence-label">TAKE ACTION</span>
            <h2>Have you encountered suspicious activity?</h2>
            <p>
              Submit information for review or find guidance on what
              to do if you have been affected by fraud.
            </p>
          </div>

          <div className="intelligence-support-actions">
            <Link to="/report-scam">Report a Scam →</Link>
            <Link to="/victim-support">Get Victim Support →</Link>
          </div>
        </section>
      </main>

      <footer className="intelligence-footer">
        <strong>ScamShield</strong>
        <span>Detect. Understand. Prevent. Protect.</span>
        <small>
          © {new Date().getFullYear()} ScamShield by LifeGuard Intelligence
        </small>
      </footer>
    </div>
  );
}

export default ScamIntelligence;