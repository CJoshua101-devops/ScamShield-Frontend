import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import "./Dashboard.css";

const API_BASE_URL = "https://scam-shield-backend-api.vercel.app/api";

const dashboardItems = [
  {
    icon: "⌕",
    title: "Scam Checker",
    description: "Check suspicious messages, links and contact details.",
    link: "/scam-checker",
    action: "Check for scams",
  },
  {
    icon: "◈",
    title: "Scam Intelligence",
    description: "Explore common fraud patterns and warning signs.",
    link: "/scam-intelligence",
    action: "Explore intelligence",
  },
  {
    icon: "⚑",
    title: "Report a Scam",
    description: "Submit information about suspicious activity.",
    link: "/report-scam",
    action: "Submit a report",
  },
  {
    icon: "◉",
    title: "Scam Alerts",
    description: "Stay informed about common scam techniques.",
    link: "/scam-alerts",
    action: "View alerts",
  },
  {
    icon: "▤",
    title: "Awareness Academy",
    description: "Learn how to recognise and prevent fraud.",
    link: "/academy",
    action: "Start learning",
  },
  {
    icon: "✚",
    title: "Victim Support",
    description: "Find guidance if you have experienced fraud.",
    link: "/victim-support",
    action: "Get support",
  },
];

function Dashboard() {
  const navigate = useNavigate();

  const {
    user,
    logout,
    authNotice,
    clearAuthNotice,
  } = useAuth();

  const [scanHistory, setScanHistory] = useState([]);
  const [scanLoading, setScanLoading] = useState(true);
  const [scanError, setScanError] = useState("");

  const [reportCount, setReportCount] = useState(0);
  const [reportLoading, setReportLoading] = useState(true);
  const [reportError, setReportError] = useState("");

  // LEARNING PROGRESS
  const [learningProgress, setLearningProgress] = useState([]);
  const [learningLoading, setLearningLoading] = useState(true);
  const [learningError, setLearningError] = useState("");

  // Fetch the logged-in user's scam scan history.
  useEffect(() => {
    let isMounted = true;

    const fetchScanHistory = async () => {
      try {
        const token = sessionStorage.getItem("scamshield_token");

        if (!token) {
          throw new Error("Your session has expired. Please log in again.");
        }

        const response = await fetch(
          `${API_BASE_URL}/scam/history`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        const data = await response.json();

        if (response.status === 401) {
          throw new Error("Your session has expired. Please log in again.");
        }

        if (!response.ok || !data.success) {
          throw new Error(
            data.message || "Unable to retrieve your scan history."
          );
        }

        if (isMounted) {
          setScanHistory(
            Array.isArray(data.scans) ? data.scans : []
          );
          setScanError("");
        }
      } catch (error) {
        if (isMounted) {
          setScanError(
            error.message || "Unable to connect to the server."
          );
        }
      } finally {
        if (isMounted) {
          setScanLoading(false);
        }
      }
    };

    fetchScanHistory();

    return () => {
      isMounted = false;
    };
  }, []);

  // Fetch the logged-in user's submitted scam reports.
  useEffect(() => {
    let isMounted = true;

    const fetchMyReports = async () => {
      try {
        const token = sessionStorage.getItem("scamshield_token");

        if (!token) {
          throw new Error("Your session has expired. Please log in again.");
        }

        const response = await fetch(
          `${API_BASE_URL}/scam-reports/my-reports`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        const data = await response.json();

        if (response.status === 401) {
          throw new Error("Your session has expired. Please log in again.");
        }

        if (!response.ok || !data.success) {
          throw new Error(
            data.message || "Unable to retrieve your submitted reports."
          );
        }

        if (isMounted) {
          const reports = Array.isArray(data.reports)
            ? data.reports
            : [];

          setReportCount(
            typeof data.count === "number"
              ? data.count
              : reports.length
          );
        }
      } catch (error) {
        if (isMounted) {
          setReportError(
            error.message || "Unable to retrieve your reports."
          );
        }
      } finally {
        if (isMounted) {
          setReportLoading(false);
        }
      }
    };

    fetchMyReports();

    return () => {
      isMounted = false;
    };
  }, []);

  // Fetch the logged-in user's Academy learning progress.
  useEffect(() => {
    let isMounted = true;

    const fetchLearningProgress = async () => {
      try {
        const token = sessionStorage.getItem("scamshield_token");

        if (!token) {
          throw new Error("Your session has expired. Please log in again.");
        }

        const response = await fetch(
          `${API_BASE_URL}/learning/progress`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        const data = await response.json();

        if (response.status === 401) {
          throw new Error("Your session has expired. Please log in again.");
        }

        if (!response.ok || !data.success) {
          throw new Error(
            data.message || "Unable to retrieve learning progress."
          );
        }

        if (isMounted) {
          setLearningProgress(
            Array.isArray(data.progress) ? data.progress : []
          );
          setLearningError("");
        }
      } catch (error) {
        if (isMounted) {
          setLearningError(
            error.message || "Unable to retrieve learning progress."
          );
        }
      } finally {
        if (isMounted) {
          setLearningLoading(false);
        }
      }
    };

    fetchLearningProgress();

    return () => {
      isMounted = false;
    };
  }, []);

  // Count high-risk and critical-risk scan results.
  const securityAlerts = scanHistory.filter((scan) =>
    ["HIGH", "CRITICAL"].includes(
      String(scan.riskLevel || "").toUpperCase()
    )
  ).length;

  // Calculate overall Academy learning progress.
  const completedLessons = learningProgress.reduce(
    (total, course) => total + (course.completedLessons || 0),
    0
  );

  const totalAcademyLessons = 12;

  const learningPercentage = Math.min(
    100,
    Math.round((completedLessons / totalAcademyLessons) * 100)
  );

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const userName = user?.fullName || user?.name || "My Account";
  const userEmail = user?.email || "ScamShield User";
  const userInitial = userName.charAt(0).toUpperCase();

  const formatDate = (dateValue) => {
    if (!dateValue) return "Date unavailable";

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) {
      return "Date unavailable";
    }

    return date.toLocaleString();
  };

  const getRiskClass = (riskLevel) => {
    switch (String(riskLevel || "").toUpperCase()) {
      case "CRITICAL":
        return "risk-critical";
      case "HIGH":
        return "risk-high";
      case "MEDIUM":
        return "risk-medium";
      case "LOW":
        return "risk-low";
      default:
        return "";
    }
  };

  return (
    <div className="dashboard-layout">

      {/* SIDEBAR */}
      <aside className="dashboard-sidebar">

        <Link to="/" className="dashboard-brand">
          <span className="dashboard-brand-icon">S</span>

          <span>
            <strong>ScamShield</strong>
            <small>by LifeGuard Intelligence</small>
          </span>
        </Link>

        <div className="sidebar-section-label">
          WORKSPACE
        </div>

        <nav className="dashboard-nav">

          <Link
            to="/dashboard"
            className="dashboard-nav-link active"
          >
            <span>▦</span> Overview
          </Link>

          <Link to="/scam-checker" className="dashboard-nav-link">
            <span>⌕</span> Scam Checker
          </Link>

          <Link to="/scam-intelligence" className="dashboard-nav-link">
            <span>◈</span> Scam Intelligence
          </Link>

          <Link to="/report-scam" className="dashboard-nav-link">
            <span>⚑</span> Report a Scam
          </Link>

          <Link to="/scam-alerts" className="dashboard-nav-link">
            <span>◉</span> Scam Alerts
          </Link>

        </nav>

        <div className="sidebar-section-label">
          LEARNING & SUPPORT
        </div>

        <nav className="dashboard-nav">

          <Link to="/academy" className="dashboard-nav-link">
            <span>▤</span> Awareness Academy
          </Link>

          <Link to="/victim-support" className="dashboard-nav-link">
            <span>✚</span> Victim Support
          </Link>

          <Link to="/my-reports" className="dashboard-nav-link">
            <span>⚑</span> My Reports
          </Link>

        </nav>

        {/* SIDEBAR BOTTOM */}
        <div className="sidebar-bottom">

          <div className="sidebar-security-card">
            <span className="security-card-icon">🛡️</span>

            <strong>Stay protected</strong>

            <p>
              Stay alert. Think before you click.
            </p>
          </div>

          <Link to="/" className="dashboard-nav-link">
            <span>⌂</span> Back to website
          </Link>

          <button
            type="button"
            className="dashboard-nav-link logout-link"
            onClick={handleLogout}
          >
            <span>↪️</span> Logout
          </button>

        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="dashboard-main">

        {/* TOPBAR */}
        <header className="dashboard-topbar">

          <div>
            <span className="dashboard-breadcrumb">
              WORKSPACE / OVERVIEW
            </span>

            <h1>Dashboard</h1>
          </div>

          <div className="dashboard-user">

            <div className="notification-icon">
              ♧
            </div>

            <div className="dashboard-avatar">
              {userInitial}
            </div>

            <div className="dashboard-user-info">
              <strong>{userName}</strong>
              <span>{userEmail}</span>
            </div>

          </div>

        </header>

        {/* AUTHENTICATION SUCCESS NOTIFICATION */}
        {authNotice && (
          <section
            className="auth-success-banner"
            role="status"
            aria-live="polite"
          >
            <div className="auth-success-icon">
              ✓
            </div>

            <div className="auth-success-content">
              <strong>{authNotice.title}</strong>
              <p>{authNotice.message}</p>
            </div>

            <button
              type="button"
              className="auth-success-close"
              onClick={clearAuthNotice}
              aria-label="Dismiss notification"
            >
              ×
            </button>
          </section>
        )}

        {/* WELCOME SECTION */}
        <section className="dashboard-welcome">

          <div>
            <span className="welcome-label">
              YOUR SECURITY WORKSPACE
            </span>

            <h2>
              Welcome to ScamShield, {userName}!
            </h2>

            <p>
              Your digital safety starts here. Detect suspicious
              activity, understand threats and protect what matters.
            </p>

            <Link
              to="/scam-checker"
              className="dashboard-primary-btn"
            >
              Start a Scam Check <span>→</span>
            </Link>
          </div>

          <div className="welcome-shield">
            🛡️
          </div>

        </section>

        {/* SECURITY OVERVIEW */}
        <section className="dashboard-overview">

          <div className="dashboard-section-heading">
            <div>
              <h2>Security Overview</h2>

              <p>
                Your ScamShield workspace at a glance.
              </p>
            </div>
          </div>

          <div className="dashboard-stats-grid">

            {/* REAL SCAN COUNT */}
            <div className="dashboard-stat-card">
              <div className="stat-icon blue-icon">⌕</div>

              <span>Scam checks</span>

              <strong>
                {scanLoading ? "..." : scanHistory.length}
              </strong>

              <small>
                {scanLoading
                  ? "Loading scan history..."
                  : scanError
                    ? scanError
                    : "Total completed scam checks"}
              </small>
            </div>

            {/* REAL REPORT COUNT */}
            <div className="dashboard-stat-card">
              <div className="stat-icon purple-icon">⚑</div>

              <span>Reports submitted</span>

              <strong>
                {reportLoading ? "..." : reportError ? "—" : reportCount}
              </strong>

              <small>
                {reportLoading
                  ? "Loading submitted reports..."
                  : reportError
                    ? "Unable to load report count"
                    : "Reports submitted by you"}
              </small>
            </div>

            {/* HIGH AND CRITICAL RISK SCANS */}
            <div className="dashboard-stat-card">
              <div className="stat-icon cyan-icon">◉</div>

              <span>Security alerts</span>

              <strong>
                {scanLoading ? "..." : scanError ? "—" : securityAlerts}
              </strong>

              <small>
                {scanLoading
                  ? "Loading security information..."
                  : scanError
                    ? "Unable to load security alerts"
                    : "High and critical risk scans detected"}
              </small>
            </div>

            {/* LEARNING PROGRESS */}
            <div className="dashboard-stat-card">
              <div className="stat-icon green-icon">▤</div>

              <span>Learning progress</span>

              <strong>
                {learningLoading
                  ? "..."
                  : learningError
                    ? "—"
                    : `${learningPercentage}%`}
              </strong>

              <small>
                {learningLoading
                  ? "Loading learning progress..."
                  : learningError
                    ? "Unable to load learning progress"
                    : `${completedLessons} of ${totalAcademyLessons} lessons completed`}
              </small>
            </div>

          </div>

        </section>

        {/* RECENT SCAN ACTIVITY */}
        <section className="dashboard-tools">

          <div className="dashboard-section-heading">
            <div>
              <h2>Recent Scan Activity</h2>

              <p>
                Your latest scam detection results.
              </p>
            </div>

            <Link to="/scam-checker">
              New scan →
            </Link>
          </div>

          {scanLoading && (
            <p>Loading your recent scans...</p>
          )}

          {!scanLoading && scanError && (
            <p role="alert">
              {scanError}
            </p>
          )}

          {!scanLoading && !scanError && scanHistory.length === 0 && (
            <div className="dashboard-tool-card">
              <h3>No scans yet</h3>

              <p>
                Your completed scam checks will appear here.
              </p>

              <Link to="/scam-checker">
                Start your first scan →
              </Link>
            </div>
          )}

          {!scanLoading && !scanError && scanHistory.length > 0 && (
            <div className="dashboard-tools-grid">

              {scanHistory.slice(0, 5).map((scan) => (
                <article
                  className="dashboard-tool-card"
                  key={scan.id}
                >
                  <div className="tool-icon">⌕</div>

                  <h3>
                    {(scan.type || scan.scanType || "Scan").toUpperCase()}
                  </h3>

                  <p>
                    {scan.content
                      ? `${scan.content.slice(0, 90)}${scan.content.length > 90 ? "..." : ""}`
                      : "No scan content available"}
                  </p>

                  <p className={getRiskClass(scan.riskLevel)}>
                    <strong>Risk level:</strong>{" "}
                    {scan.riskLevel || "Unavailable"}
                  </p>

                  <p>
                    <strong>Result:</strong>{" "}
                    {scan.suspicious
                      ? "Suspicious"
                      : "No obvious indicators"}
                  </p>

                  <small>
                    {formatDate(scan.createdAt)}
                  </small>
                </article>
              ))}

            </div>
          )}

        </section>

        {/* SECURITY TOOLS */}
        <section className="dashboard-tools">

          <div className="dashboard-section-heading">
            <div>
              <h2>Your Security Tools</h2>

              <p>
                Choose a service to continue.
              </p>
            </div>
          </div>

          <div className="dashboard-tools-grid">

            {dashboardItems.map((item) => (
              <article
                className="dashboard-tool-card"
                key={item.title}
              >
                <div className="tool-icon">
                  {item.icon}
                </div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <Link to={item.link}>
                  {item.action} <span>→</span>
                </Link>
              </article>
            ))}

          </div>

        </section>

        {/* SECURITY REMINDER */}
        <section className="dashboard-reminder">

          <div className="reminder-icon">
            🛡️
          </div>

          <div>
            <strong>Your security reminder</strong>

            <p>
              Never share your passwords, PINs or one-time
              verification codes. Verify unexpected requests
              before taking action.
            </p>
          </div>

        </section>

        {/* FOOTER */}
        <footer className="dashboard-footer">

          <span>
            ©️ 2026 ScamShield by LifeGuard Intelligence
          </span>

          <span>
            Detect. Understand. Prevent. Protect.
          </span>

        </footer>

      </main>

    </div>
  );
}

export default Dashboard;