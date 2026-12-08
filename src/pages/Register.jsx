import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // HANDLE INPUT CHANGES
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    setErrorMessage("");
  };

  // HANDLE REGISTRATION
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isSubmitting) return;

    setErrorMessage("");

    const fullName = formData.fullName.trim();
    const email = formData.email.trim().toLowerCase();
    const password = formData.password;
    const confirmPassword = formData.confirmPassword;

    // VALIDATE REQUIRED FIELDS
    if (!fullName || !email || !password || !confirmPassword) {
      setErrorMessage(
        "Please complete all required fields."
      );
      return;
    }

    // VALIDATE EMAIL
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      setErrorMessage(
        "Please enter a valid email address."
      );
      return;
    }

    // VALIDATE PASSWORD LENGTH
    if (password.length < 8) {
      setErrorMessage(
        "Your password must contain at least 8 characters."
      );
      return;
    }

    // VALIDATE PASSWORD MATCH
    if (password !== confirmPassword) {
      setErrorMessage(
        "Your passwords do not match. Please try again."
      );
      return;
    }

    // CHECK REGISTRATION FUNCTION
    if (typeof register !== "function") {
      setErrorMessage(
        "Registration service is unavailable. Please refresh the page."
      );
      return;
    }

    setIsSubmitting(true);

    try {
      // SEND DATA TO AUTHCONTEXT
      // AuthContext converts fullName to backend field "name".
      const result = await register({
        fullName,
        email,
        password,
      });

      if (!result || result.success !== true) {
        setErrorMessage(
          result?.message ||
          "Registration could not be completed."
        );
        return;
      }

      // REGISTRATION WITHOUT AUTOMATIC LOGIN
      if (result.requiresLogin) {
        navigate("/login", {
          replace: true,
          state: {
            message:
              result.message ||
              "Account created successfully. Please sign in.",
          },
        });

        return;
      }

      // REGISTRATION WITH AUTHENTICATION
      navigate("/dashboard", {
        replace: true,
      });
    } catch (error) {
      console.error("Registration error:", error);

      setErrorMessage(
        error.message ||
        "Unable to connect to the server. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-card">

        {/* BRAND */}
        <Link to="/" className="auth-brand">
          <span className="auth-brand-icon"></span>

          <span className="auth-brand-text">
            <strong>ScamShield</strong>
            <small>by LifeGuard Intelligence</small>
          </span>
        </Link>

        {/* HEADING */}
        <div className="auth-heading">
          <h1>Create your account</h1>

          <p>
            Join ScamShield and take control of your digital safety.
          </p>
        </div>

        {/* REGISTRATION FORM */}
        <form
          onSubmit={handleSubmit}
          className="auth-form"
          noValidate
        >
          {/* FULL NAME */}
          <div className="form-group">
            <label htmlFor="fullName">Full Name</label>

            <input
              type="text"
              id="fullName"
              name="fullName"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={handleChange}
              autoComplete="name"
              required
            />
          </div>

          {/* EMAIL */}
          <div className="form-group">
            <label htmlFor="email">Email Address</label>

            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email address"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
              required
            />
          </div>

          {/* PASSWORD */}
          <div className="form-group">
            <label htmlFor="password">Password</label>

            <div className="password-input-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                autoComplete="new-password"
                minLength={8}
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() =>
                  setShowPassword((previous) => !previous)
                }
                aria-label={
                  showPassword ? "Hide password" : "Show password"
                }
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            <small className="password-hint">
              Use at least 8 characters.
            </small>
          </div>

          {/* CONFIRM PASSWORD */}
          <div className="form-group">
            <label htmlFor="confirmPassword">
              Confirm Password
            </label>

            <div className="password-input-wrapper">
              <input
                type={
                  showConfirmPassword ? "text" : "password"
                }
                id="confirmPassword"
                name="confirmPassword"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                autoComplete="new-password"
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() =>
                  setShowConfirmPassword((previous) => !previous)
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

          {/* ERROR MESSAGE */}
          {errorMessage && (
            <div className="auth-error" role="alert">
              {errorMessage}
            </div>
          )}

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            className="register-submit-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              "Creating Account..."
            ) : (
              <>
                Create Account{" "}
                <span aria-hidden="true">→</span>
              </>
            )}
          </button>
        </form>

        {/* LOGIN LINK */}
        <div className="auth-footer">
          <p>
            Already have an account?{" "}
            <Link to="/login">Sign in</Link>
          </p>
        </div>

        {/* SECURITY NOTE */}
        <div className="auth-security-note">
          <span aria-hidden="true">🔒</span>
          Your security matters. Your account is protected by
          ScamShield authentication.
        </div>

        {/* BACK HOME */}
        <div className="auth-back-home">
          <Link to="/">← Back to Home</Link>
        </div>

      </div>
    </main>
  );
}

export default Register;