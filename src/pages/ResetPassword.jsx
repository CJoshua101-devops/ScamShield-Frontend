import React, { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

function ResetPassword() {
  const [searchParams] = useSearchParams();

  // Get reset token from the email link
  const token = searchParams.get("token");

  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setMessage("");
    setMessageType("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setMessageType("");

    if (!token) {
      setMessage(
        "Your reset link is invalid or missing. Please request a new password reset email."
      );
      setMessageType("error");
      return;
    }

    if (formData.password.length < 8) {
      setMessage("Password must be at least 8 characters.");
      setMessageType("error");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setMessage("Your passwords do not match.");
      setMessageType("error");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "https://scamshield-backend-adfb.onrender.com/api/auth/reset-password",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            token,
            newPassword: formData.password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to reset your password."
        );
      }

      setMessage(
        "Your password has been reset successfully. You can now log in using your new password."
      );
      setMessageType("success");

      setFormData({
        password: "",
        confirmPassword: "",
      });

      setShowPassword(false);
      setShowConfirmPassword(false);
    } catch (error) {
      setMessage(
        error.message || "Something went wrong. Please try again."
      );
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card reset-password-card">

        <div className="reset-password-header">
          <h1>Reset Password</h1>

          <p>
            Create a strong new password to secure your
            ScamShield account.
          </p>
        </div>

        {message && (
          <div
            className={`reset-password-message ${messageType}`}
            role={messageType === "error" ? "alert" : "status"}
            aria-live="polite"
          >
            <span className="reset-message-icon">
              {messageType === "success" ? "✓" : "!"}
            </span>

            <span>{message}</span>
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="reset-password-form"
        >

          {/* NEW PASSWORD */}

          <div className="reset-password-group">
            <label htmlFor="password">
              New Password
            </label>

            <div className="reset-password-field">
              <input
                id="password"
                className="reset-password-input"
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter your new password"
                value={formData.password}
                onChange={handleChange}
                minLength={8}
                autoComplete="new-password"
                required
              />

              <button
                type="button"
                className="reset-password-toggle"
                onClick={() =>
                  setShowPassword((previous) => !previous)
                }
                aria-label={
                  showPassword
                    ? "Hide new password"
                    : "Show new password"
                }
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            <small className="reset-password-hint">
              Use at least 8 characters.
            </small>
          </div>

          {/* CONFIRM PASSWORD */}

          <div className="reset-password-group">
            <label htmlFor="confirmPassword">
              Confirm New Password
            </label>

            <div className="reset-password-field">
              <input
                id="confirmPassword"
                className="reset-password-input"
                type={
                  showConfirmPassword ? "text" : "password"
                }
                name="confirmPassword"
                placeholder="Confirm your new password"
                value={formData.confirmPassword}
                onChange={handleChange}
                minLength={8}
                autoComplete="new-password"
                required
              />

              <button
                type="button"
                className="password-toggle-btn"
                onClick={() =>
                  setShowConfirmPassword(
                    (previous) => !previous
                  )
                }
                aria-label={
                  showConfirmPassword
                    ? "Hide confirm password"
                    : "Show confirm password"
                }
              >
                {showConfirmPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {/* SUBMIT BUTTON */}

          <button
            type="submit"
            className="reset-password-submit"
            disabled={loading}
          >
            {loading ? (
              "Resetting Password..."
            ) : (
              <>
                Reset Password <span aria-hidden="true">→</span>
              </>
            )}
          </button>

        </form>

        <p className="reset-password-footer">
          Remember your password?{" "}
          <Link to="/login">
            Back to Login
          </Link>
        </p>

      </div>
    </div>
  );
}

export default ResetPassword;