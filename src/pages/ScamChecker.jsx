import { useState } from "react";
import { Link } from "react-router-dom";
import "../App.css";

function ScamChecker() {
  const [content, setContent] = useState("");
  const [scanType, setScanType] = useState("link");
  const [feedback, setFeedback] = useState("");
  const [feedbackType, setFeedbackType] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    if (!content.trim()) {
      setFeedback("Please paste a message or suspicious content to check.");
      setFeedbackType("error");
      setResult(null);
      return;
    }

    const token = sessionStorage.getItem("scamshield_token");

    if (!token) {
      setFeedback("Your session has expired. Please log in again.");
      setFeedbackType("error");
      setResult(null);
      return;
    }

    try {
      setLoading(true);
      setResult(null);
      setFeedback("Analysing your message...");
      setFeedbackType("info");

      const response = await fetch(
        "https://scamshield-backend-adfb.onrender.com/api/scam/scan",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            type: scanType,
            content: content.trim(),
          }),
        }
      );

      const data = await response.json();

      console.log("SCAM SCAN API RESPONSE:", data);

      if (!response.ok || data.success === false) {
        throw new Error(
          data.message || "Scam analysis failed."
        );
      }

      // Support the backend response structure.
      const scan =
      data.scan ||
      data.result ||
      data.data?.scan ||
      data.data?.result ||
      data.data ||
      data;

      const riskLevel =
        scan.riskLevel ||
        scan.risk_level ||
        "Unknown";

      const indicators =
        scan.indicators ||
        scan.detectedIndicators ||
        [];

      setResult({
        riskLevel,
        suspicious: scan.suspicious,
        indicators: Array.isArray(indicators)
          ? indicators
          : [],
        scanType: scan.scanType  || data.scanType || scanType,
      });

      setFeedback("Analysis completed successfully.");
      setFeedbackType("success");

    } catch (error) {
      setResult(null);
      setFeedback(
        error.message || "Unable to analyse this message."
      );
      setFeedbackType("error");

    } finally {
      setLoading(false);
    }
  }

  function clearScan() {
    setContent("");
    setFeedback("");
    setFeedbackType("");
    setResult(null);
  }

  return (
    <main className="detector-dashboard">

      {/* Sidebar */}
      <aside className="detector-sidebar">

        <Link to="/" className="detector-brand">
          <span className="detector-brand-icon">S</span>
          <span>
            <strong>ScamShield</strong>
            <small>by LifeGuard Intelligence</small>
          </span>
        </Link>

        <nav className="detector-navigation">

          <span className="detector-nav-heading">
            WORKSPACE
          </span>

          <Link to="/" className="detector-nav-item">
            <span>⌂</span> Home
          </Link>

          <Link
            to="/scam-checker"
            className="detector-nav-item active"
          >
            <span>🎭</span> Scam Detector
          </Link>

          <Link
            to="/scam-intelligence"
            className="detector-nav-item"
          >
            <span>◇</span> Scam Intelligence
          </Link>

          <Link
            to="/report-scam"
            className="detector-nav-item"
          >
            <span>⚑</span> Report a Scam
          </Link>

          <Link
            to="/scam-alerts"
            className="detector-nav-item"
          >
            <span>◉</span> Scam Alerts
          </Link>

          <span className="detector-nav-heading">
            LEARNING & SUPPORT
          </span>

          <Link
            to="/academy"
            className="detector-nav-item"
          >
            <span>▤</span> Awareness Academy
          </Link>

          <Link
            to="/victim-support"
            className="detector-nav-item"
          >
            <span>✚</span> Victim Support
          </Link>

        </nav>

        <div className="detector-sidebar-footer">
          <span className="detector-status-dot"></span>
          Your digital safety matters
        </div>

      </aside>

      {/* Main content */}
      <section className="detector-main">

        <div className="detector-topbar">
          <span>SECURITY TOOLS / SCAM DETECTOR</span>
          <span className="detector-beta">BETA</span>
        </div>

        <div className="detector-content">

          {/* Security illustration */}
          <div className="detector-visual">

            <div className="detector-orbit orbit-one"></div>
            <div className="detector-orbit orbit-two"></div>

            <div className="detector-mask">
              <svg
                viewBox="0 0 240 240"
                role="img"
                aria-label="Digital security mask illustration"
              >
                <defs>
                  <linearGradient
                    id="maskGradient"
                    x1="0"
                    y1="0"
                    x2="1"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#e0d8ff" />
                    <stop offset="50%" stopColor="#9276ff" />
                    <stop offset="100%" stopColor="#4630b8" />
                  </linearGradient>

                  <linearGradient
                    id="faceGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#9b8bff" />
                    <stop offset="100%" stopColor="#332078" />
                  </linearGradient>
                </defs>

                <path
                  d="M120 17 C54 17 24 52 27 112 L34 166 C38 204 76 222 120 222 C164 222 202 204 206 166 L213 112 C216 52 186 17 120 17Z"
                  fill="url(#faceGradient)"
                  stroke="#b7a9ff"
                  strokeWidth="5"
                />

                <path
                  d="M45 105 C43 65 72 39 120 39 C168 39 197 65 195 105 L188 160 C184 190 154 205 120 205 C86 205 56 190 52 160Z"
                  fill="url(#maskGradient)"
                />

                <path
                  d="M55 106 Q80 77 111 104 L103 139 Q77 153 57 130Z"
                  fill="#10143b"
                />

                <path
                  d="M129 104 Q160 77 185 106 L183 130 Q163 153 137 139Z"
                  fill="#10143b"
                />

                <path
                  d="M55 106 Q80 77 111 104"
                  fill="none"
                  stroke="#e5ddff"
                  strokeWidth="5"
                  strokeLinecap="round"
                />

                <path
                  d="M129 104 Q160 77 185 106"
                  fill="none"
                  stroke="#e5ddff"
                  strokeWidth="5"
                  strokeLinecap="round"
                />

                <path
                  d="M72 168 Q120 185 168 168"
                  fill="none"
                  stroke="#c4b8ff"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </div>

          </div>

          {/* Scam detection form */}
          <div className="detector-form-section">

            <div className="detector-heading">
              <div>
                <span className="detector-eyebrow">
                  INTELLIGENT THREAT DETECTION
                </span>

                <h1>
                  Scam Detector
                  <span className="detector-heading-beta">
                    Beta
                  </span>
                </h1>
              </div>

              <p>
                Unmask phishing in your messages and stay
                safe from scams.
              </p>
            </div>

            <form onSubmit={handleSubmit}>
            <div className="detector-scan-type">
           <label htmlFor="scanType">What would you like to check?</label>

           <select
             id="scanType"
             value={scanType}
             onChange={(event) => {
               setScanType(event.target.value);
               setFeedback("");
               setFeedbackType("");
               setResult(null);
             }}
            >

             <option value="link">Website / Link</option>
             <option value="message">Text Message</option>
             <option value="email">Email</option>
             <option value="phone">Phone Number</option>
             </select>
            </div>
              <div className="detector-textarea-wrapper">

                <textarea
                  value={content}
                  onChange={(event) => {
                    setContent(event.target.value);
                    setFeedback("");
                    setFeedbackType("");
                    setResult(null);
                  }}
                  placeholder="Paste a suspicious message or email here..."
                  maxLength={10000}
                  aria-label="Suspicious content to check"
                />

                <span className="detector-character-count">
                  {content.length}/10000
                </span>

              </div>

              <div className="detector-privacy-note">
                <span>ⓘ</span>
                <p>
                  For your privacy, avoid including personal
                  information or sensitive security credentials.
                </p>
              </div>

              <div className="detector-security-warning">
                <span>🔒</span>
                <p>
                  Never submit passwords, PINs, banking security
                  codes or one-time passwords.
                </p>
              </div>

              <div className="detector-action">
                <button
                  type="submit"
                  className="detector-check-button"
                  disabled={loading}
                >
                  {loading ? "Analysing..." : "Check"}
                </button>
              </div>

            </form>

            {/* Feedback */}
            {feedback && (
              <div
                className={`detector-feedback ${feedbackType}`}
                role="status"
                aria-live="polite"
              >
                {feedback}
              </div>
            )}

            {/* Actual backend scan results */}
            {result && (
              <div className="detector-feedback success">

                <h3>Scan Results</h3>

                <p>
                  <strong>Risk Level:</strong>{" "}
                  {result.riskLevel}
                </p>

                <p>
                  <strong>Suspicious:</strong>{" "}
                  {result.suspicious === true
                    ? "Yes"
                    : result.suspicious === false
                    ? "No"
                    : "Not provided"}
                </p>

                <p>
                  <strong>Scan Type:</strong>{" "}
                  {result.scanType}
                </p>

                <h4>Detected Indicators</h4>

                {result.indicators.length > 0 ? (
                  <ul>
                    {result.indicators.map((indicator, index) => (
                      <li key={index}>
                        {typeof  indicator === "string"
                          ? indicator
                          : indicator.name ||
                            indicator.label ||
                            indicator.description ||
                            JSON.stringify(indicator)}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>No indicators were returned by the server.</p>
                )}

                <button
                  type="button"
                  onClick={clearScan}
                  className="detector-check-button"
                >
                  New Scan
                </button>

              </div>
            )}

            {/* Safety disclaimer */}
            <div className="detector-disclaimer">
              <span>ⓘ</span>
              ScamShield provides automated risk screening.
              Results are indicators, not a guarantee that
              content is safe or fraudulent. Always verify
              suspicious requests through official channels.
            </div>

          </div>

        </div>

        <footer className="detector-footer">
          <Link to="/">← Return to ScamShield Home</Link>
          <span>ScamShield by LifeGuard Intelligence</span>
        </footer>

      </section>

    </main>
  );
}

export default ScamChecker;