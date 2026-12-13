import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./MyReports.css";

const API_URL =
  "https://scam-shield-backend-api.vercel.app/api/scam-reports/my-reports";
  
function MyReports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchReports = async () => {
      const token = sessionStorage.getItem("scamshield_token");

      if (!token) {
        setError("Please log in to view your submitted reports.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(API_URL, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Unable to load reports."
          );
        }

        setReports(data.reports || []);
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, []);

  if (loading) {
    return (
      <main className="my-reports-page">
        <p>Loading your reports...</p>
      </main>
    );
  }

  return (
    <main className="my-reports-page">
      <header className="my-reports-header">
        <span>SCAMSHIELD REPORT CENTRE</span>
        <h1>My Submitted Reports</h1>
        <p>
          View and track the scam reports you have submitted.
        </p>

        <Link to="/report-scam">
          Submit another report →
        </Link>
      </header>

      {error && <p role="alert">{error}</p>}

      {!error && reports.length === 0 && (
        <section>
          <h2>No reports yet</h2>
          <p>You haven't submitted any scam reports.</p>
          <Link to="/report-scam">Report a scam</Link>
        </section>
      )}

      {!error && reports.length > 0 && (
        <section className="my-reports-list">
          <h2>Your reports ({reports.length})</h2>

          {reports.map((report) => (
            <article
              className="my-report-card"
              key={report.id}
            >
              <div>
                <h3>{report.category}</h3>

                <p>
                  <strong>Suspicious item:</strong>{" "}
                  {report.suspiciousItem}
                </p>

                <p>{report.description}</p>

                <p>
                  <strong>Submitted:</strong>{" "}
                  {report.createdAt
                    ? new Date(report.createdAt).toLocaleString()
                    : "Date unavailable"}
                </p>
              </div>

              <span className="my-report-status">
                {report.status || "SUBMITTED"}
              </span>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}

export default MyReports;