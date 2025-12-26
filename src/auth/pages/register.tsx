import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Skeleton } from "@/components/ui/skeleton";
import "./auth.css";

const Register: React.FC = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // await registerUser(form);
      await new Promise((res) => setTimeout(res, 1500)); // simulate API

      navigate("/verify-otp", {
        state: {
          ref: "AMZ392002",
          email: form.email,
        },
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        {isLoading ? (
          <Skeleton />
        ) : (
          <>
            <h2>Create an account</h2>
            <p className="subtitle">Sign up to get started</p>

            <form onSubmit={handleSubmit}>
              <input name="fullName" placeholder="Full name" onChange={handleChange} required />
              <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
              <input name="phone" placeholder="Phone number" onChange={handleChange} required />
              <input type="password" name="password" placeholder="Password" onChange={handleChange} required />

              <button type="submit" className="primary-btn">
                Register
              </button>
            </form>

            <div className="divider">Or sign up with</div>

            <div className="social-login single">
              <button className="google">Continue with Google</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Register;
