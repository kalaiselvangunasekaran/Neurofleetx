import React, { useState } from "react";
import "./Auth.css";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");

  const handleForgot = (e) => {
    e.preventDefault();
    alert(`Password reset link sent to ${email}`);
  };

  return (
    <div className="login-background">
      <h1 className="site-title">Neurofleetx</h1>

      <div className="login-box">
        <form onSubmit={handleForgot}>
          <h2>Forgot Password</h2>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter Registered Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-btn">Send Reset Link</button>
          <p className="signup-text">
            Back to <a href="/login">Login</a>
          </p>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;
