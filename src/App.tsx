import { Routes, Route } from "react-router-dom";

// Auth pages (use the Vite/TS alias `@` -> ./src)
import Login from "@/auth/pages/Login";
import Register from "@/auth/pages/register";
import VerifyOtp from "@/auth/pages/VerifyOtp";

function App() {
  return (
    <Routes>
      {/* Default */}
      <Route path="/" element={<Login />} />

      {/* Auth */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/verify-otp" element={<VerifyOtp />} />

      {/* Protected area (later) */}
      <Route path="/dashboard" element={<div>Dashboard</div>} />

      {/* 404 */}
      <Route path="*" element={<div>Page not found</div>} />
    </Routes>
  );
}

export default App;

