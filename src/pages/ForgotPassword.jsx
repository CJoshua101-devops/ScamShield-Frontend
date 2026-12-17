import React, { useState } from "react";
import { Link } from "react-router-dom";

// ScamShield deployed Vercel backend
const API_URL =
  "https://scam-shield-backend-api.vercel.app/api/auth/forgot-password";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setEmail(e.target.value);
    setSuccessMessage("");
    setErrorMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    setSuccessMessage("");
    setErrorMessage("");

    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail) {
      setErrorMessage("Please enter your email address.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(normalizedEmail)) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: normalizedEmail,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || data.success === false) {
        throw new Error(
          data.message ||
            "Unable to process your request. Please try again."
        );
      }

      setSuccessMessage(
        data.message ||
          "If an account exists for this email, password reset instructions have been sent. Please check your inbox."
      );

    } catch (error) {
      console.error("Forgot password error:", error);

      setErrorMessage(
        error.message === "Failed to fetch"
          ? "Unable to connect to ScamShield. Please check your internet connection or try again later."
          : error.message ||
              "Unable to connect to ScamShield. Please try again."
      );

    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card forgot-password-card">

        <h1>Forgot Password?</h1>

        <p>
          No worries! Enter your registered email address
          and we'll help you get back into your ScamShield
          account.
        </p>

        <form onSubmit={handleSubmit} noValidate>

          <label htmlFor="email">
            Email Address
          </label>

          <input
            id="email"
            type="email"
            name="email"
            placeholder="Enter your email address"
            value={email}
            onChange={handleChange}
            autoComplete="email"
            required
          />

          {errorMessage && (
            <div className="auth-error" role="alert">
              {errorMessage}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting
              ? "Sending Instructions..."
              : "Send Reset Instructions"}
          </button>

        </form>

        {successMessage && (
          <div
            className="success-message"
            role="status"
          >
            <span className="success-icon">
              ✓
            </span>

            <div>
              <strong>Request Received!</strong>
              <p>{successMessage}</p>
            </div>
          </div>
        )}

        <p className="forgot-password-back">
          Remember your password?{" "}
          <Link to="/login">
            Back to Login
          </Link>
        </p>

      </div>
    </div>
  );
}

export default ForgotPassword;