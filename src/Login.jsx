import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

// The name used to save the email in the browser
const STORAGE_KEY = "rememberedEmail";

// Read the saved email (returns "" if there is none or storage is blocked)
function getSavedEmail() {
  try {
    return localStorage.getItem(STORAGE_KEY) || "";
  } catch {
    return "";
  }
}

// Save or remove the email. We never save the password.
function saveEmail(email, shouldRemember) {
  try {
    if (shouldRemember) {
      localStorage.setItem(STORAGE_KEY, email);
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // Storage is not available, so we simply skip it
  }
}

// Check the form and return an object with any error messages
function validate(email, password) {
  const errors = {};

  if (!email) {
    errors.email = "Please enter your email.";
  } else if (!/^\S+@\S+\.\S+$/.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!password) {
    errors.password = "Please enter your password.";
  } else if (password.length < 6) {
    errors.password = "Password must be at least 6 characters.";
  }

  return errors;
}

// The "eye" icon used by the show/hide password button
function EyeIcon({ crossed }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
      {crossed && <line x1="4" y1="4" x2="20" y2="20" />}
    </svg>
  );
}

function Login() {
  const navigate = useNavigate(); // lets us change pages from code

  const [email, setEmail] = useState(getSavedEmail);
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(() => getSavedEmail() !== "");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault(); // stop the page from reloading

    const newErrors = validate(email.trim(), password);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setIsLoading(true);

    // DEMO ONLY: this waits 1.5 seconds and accepts any valid input.
    // Replace it with a call to your own login API.
    await new Promise((resolve) => setTimeout(resolve, 1500));

    saveEmail(email.trim(), rememberMe);
    setIsLoading(false);
    navigate("/newyear"); // only reached when validation passed
  }

  return (
    <main className="login-page">
      {/* Floating circles in the background (decoration only) */}
      <div className="blob blob-one" aria-hidden="true" />
      <div className="blob blob-two" aria-hidden="true" />

      <section className="login-card">
        <div className="login-logo" aria-hidden="true">
          ✦
        </div>
        <h1>Welcome back</h1>
        <p className="login-subtitle">Log in to continue to your account</p>

        <form onSubmit={handleSubmit} noValidate>
          {/* Email */}
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={errors.email ? "input-error" : ""}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
            {errors.email && (
              <p id="email-error" className="error-text" role="alert">
                {errors.email}
              </p>
            )}
          </div>

          {/* Password with show/hide button */}
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="password-wrapper">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={errors.password ? "input-error" : ""}
                aria-invalid={Boolean(errors.password)}
                aria-describedby={
                  errors.password ? "password-error" : undefined
                }
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                <EyeIcon crossed={showPassword} />
              </button>
            </div>
            {errors.password && (
              <p id="password-error" className="error-text" role="alert">
                {errors.password}
              </p>
            )}
          </div>

          {/* Remember me + Forgot password */}
          <div className="form-options">
            <label className="remember-me">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              Remember me
            </label>
            <a href="/forgot-password">Forgot password?</a>
          </div>

          <button type="submit" className="login-button" disabled={isLoading}>
            {isLoading ? (
              <>
                <span className="spinner" aria-hidden="true" />
                Logging in...
              </>
            ) : (
              "Log in"
            )}
          </button>
        </form>

        <p className="signup-text">
          Don't have an account? <a href="/signup">Create account</a>
        </p>
      </section>
    </main>
  );
}

export default Login;
