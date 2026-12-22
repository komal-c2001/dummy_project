
import { useState } from "react";
import { Link } from "react-router-dom";
import { GraduationCap } from "lucide-react";
import "./Login.css";

function ForgotPassword() {
  const [email, setEmail] = useState("");

  function handleReset(e) {
    e.preventDefault();

    alert("Password reset functionality will be connected to the backend.");
  }

  return (
    <div className="login-page">
      <div className="login-card">

        <div className="login-logo">
          <GraduationCap size={42} />
        </div>

        <h1>Forgot Password?</h1>

        <p className="login-subtitle">
          Enter your registered email address to reset your password.
        </p>

        <form onSubmit={handleReset}>
          <div className="login-field">
            <label>Email Address</label>

            <input
              type="email"
              placeholder="Enter your registered email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-button">
            Reset Password
          </button>
        </form>

        <p className="login-footer">
          <Link to="/">Back to Login</Link>
        </p>

      </div>
    </div>
  );
}

export default ForgotPassword;
