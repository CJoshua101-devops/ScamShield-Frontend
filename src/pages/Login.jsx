import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrorMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isLoading) return;

    const email = formData.email.trim().toLowerCase();
    const password = formData.password;

    if (!email || !password) {
      setErrorMessage(
        "Please enter your email address and password."
      );
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    try {
      setIsLoading(true);
      setErrorMessage("");

      if (typeof login !== "function") {
        throw new Error("Authentication service is unavailable.");
      }

      const result = await login({ email, password });

      if (!result || result.success !== true) {
        setErrorMessage(
          result?.message ||
          "Invalid email or password. Please try again."
        );
        return;
      }

      navigate("/dashboard", {
        replace: true,
        state: { loginSuccess: true },
      });

    } catch (error) {
      console.error("LOGIN ERROR:", error);

      setErrorMessage(
        error.message ||
        "Unable to sign in. Please try again."
      );

    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">

        {/* BRAND */}
        <div className="auth-brand">
          <Link to="/" className="auth-brand-name">
            ScamShield
          </Link>

          <p>by LifeGuard Intelligence</p>
        </div>

        {/* HEADING */}
        <div className="auth-heading">
          <h1>Welcome back</h1>

          <p>
            Sign in to your ScamShield account and continue
            protecting yourself from digital threats.
          </p>
        </div>

        {/* LOGIN FORM */}
        <form
          className="auth-form"
          onSubmit={handleSubmit}
          noValidate
        >

          {/* EMAIL */}
          <div className="auth-form-group">
            <label htmlFor="login-email">
              Email Address
            </label>

            <input
              id="login-email"
              type="email"
              name="email"
              placeholder="Enter your email address"
              value={formData.email}
              onChange={handleChange}
              autoComplete="username"
              required
              disabled={isLoading}
            />
          </div>

          {/* PASSWORD */}
          <div className="auth-form-group">
            <label htmlFor="login-password">
              Password
            </label>

            <div className="password-input-wrapper">
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                autoComplete="current-password"
                required
                disabled={isLoading}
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
                aria-pressed={showPassword}
                disabled={isLoading}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {/* FORGOT PASSWORD */}
          <div className="forgot-password-link">
            <Link to="/forgot-password">
              Forgot password?
            </Link>
          </div>

          {/* ERROR MESSAGE */}
          {errorMessage && (
            <div
              className="error-message"
              role="alert"
              aria-live="polite"
            >
              {errorMessage}
            </div>
          )}

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            className="auth-submit-btn"
            disabled={isLoading}
          >
            {isLoading ? "Signing In..." : "Sign In →"}
          </button>

        </form>

        {/* REGISTER LINK */}
        <div className="auth-switch-link">
          <p>
            Don't have an account?{" "}
            <Link to="/register">
              Create an account
            </Link>
          </p>
        </div>

        {/* SECURITY MESSAGE */}
        <div className="auth-security-message">
          <p>
            🛡️ Your digital safety matters.
            Stay protected with ScamShield.
          </p>
        </div>

        {/* HOMEPAGE */}
        <div className="auth-back-link">
          <Link to="/">
            ← Back to homepage
          </Link>
        </div>

      </div>
    </div>
  );
}

export default Login;