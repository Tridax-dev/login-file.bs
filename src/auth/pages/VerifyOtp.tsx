import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../pages/auth.css";

const VerifyOtp: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const { email } = location.state as {
    email: string;
  };

  const [otp, setOtp] = useState("");

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();

    // POST /auth/verify-otp
    // { ref, otp }

    navigate("/dashboard");
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Verify your account</h2>
        <p className="subtitle">
          Enter the OTP sent to <strong>{email}</strong>
        </p>

        <form onSubmit={handleVerify}>
          <input
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            required
          />

          <button type="submit" className="primary-btn">
            Verify OTP
          </button>
        </form>

        <p className="resend">
          Didn’t get a code? <span>Resend</span>
        </p>
      </div>
    </div>
  );
};

export default VerifyOtp;
