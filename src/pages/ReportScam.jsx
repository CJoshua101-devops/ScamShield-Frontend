import React, { useState } from "react";
import { Link } from "react-router-dom";
const API_URL = "https://scamshield-backend-adfb.onrender.com/api/scam-reports";
function ReportScam() {
  const [formData, setFormData] = useState({
    category: "",
    suspiciousItem: "",
    description: "",
    email: "",
  });
  const [feedback, setFeedback] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
    setFeedback("");
  }
  async function handleSubmit(event) {
    event.preventDefault();
    if (
      !formData.category ||
      !formData.suspiciousItem.trim() ||
      !formData.description.trim()
    ) {
      setFeedback("Please complete all required fields.");
      return;
    }
    const token = sessionStorage.getItem("scamshield_token");
    if (!token) {
      setFeedback("Please log in before submitting a scam report.");
      return;
    }
    setIsSubmitting(true);
    setFeedback("");
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          category: formData.category,
          suspiciousItem: formData.suspiciousItem.trim(),
          description: formData.description.trim(),
          contactEmail: formData.email.trim(),
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(
          data.message || "Unable to submit your scam report."
        );
      }
      setFeedback(
        data.message || "Your scam report was submitted successfully."
      );
      setFormData({
        category: "",
        suspiciousItem: "",
        description: "",
        email: "",
      });
    } catch (error) {
      setFeedback(
        error.message || "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }
  return (
    <div className="app-shell">
      <header className="navbar">
        <Link to="/" className="brand">
          <span className="brand-icon">S</span>
          <span className="brand-copy">
            <strong>ScamShield</strong>
            <small>BY LIFEGUARD INTELLIGENCE</small>
          </span>
        </Link>
        <Link to="/" className="button button-primary">
          ← Back to Home
        </Link>
      </header>
      <main className="section">
        <div className="eyebrow">
          <span className="status-dot" />
          HELP PROTECT OTHERS
        </div>
        <h1>Report a Scam</h1>
        <p>
          Have you encountered suspicious activity?
          Share the details with ScamShield to help
          raise awareness and protect others.
        </p>
        <div className="checker-panel">
          <div className="checker-panel-heading">
            <span className="panel-kicker">
              SCAMSHIELD REPORT CENTRE
            </span>
            <h2>Tell us what happened</h2>
            <p>
              Please provide accurate information.
              Never include passwords, PINs or one-time
              security codes.
            </p>
          </div>
          <form onSubmit={handleSubmit}>
            <label htmlFor="category">
              Scam category *
            </label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="">Select a category</option>
              <option value="Financial fraud">Financial fraud</option>
              <option value="Job scam">Job or recruitment scam</option>
              <option value="Online shopping">Online shopping scam</option>
              <option value="Investment scam">Investment scam</option>
              <option value="Phishing">Phishing or identity theft</option>
              <option value="Romance scam">Romance scam</option>
              <option value="Other">Other</option>
            </select>
            <label htmlFor="suspiciousItem">
              Suspicious link, phone number, email or account *
            </label>
            <input
              id="suspiciousItem"
              type="text"
              name="suspiciousItem"
              value={formData.suspiciousItem}
              onChange={handleChange}
              placeholder="Enter the suspicious information"
              required
            />
            <label htmlFor="description">
              Describe what happened *
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Explain what happened and why you suspect fraud..."
              rows="6"
              required
            />
            <label htmlFor="email">
              Contact email (optional)
            </label>
            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email address"
            />
            <p className="support-warning">
              Important: Do not submit passwords, PINs,
              banking security codes or one-time passwords.
            </p>
            <button
              type="submit"
              className="button button-primary"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? "Submitting Report..."
                : "Submit Scam Report →"}
            </button>
            {feedback && (
              <p role="status" aria-live="polite">
                {feedback}
              </p>
            )}
          </form>
        </div>
      </main>
    </div>
  );
}
export default ReportScam;