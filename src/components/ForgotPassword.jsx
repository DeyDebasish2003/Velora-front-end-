import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/api"; // apna Axios instance path check kar lena

const ForgotPassword = () => {
  const navigate = useNavigate();

  const [step, setStep] = useState("email"); // "email" | "otp" | "password"
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [infoMessage, setInfoMessage] = useState("");

  const getServerError = (err, fallback) => {
    if (err?.response?.data?.message) return err.response.data.message;
    if (typeof err?.response?.data === "string" && err.response.data.trim()) {
      return err.response.data;
    }
    if (err?.message) return `Server error: ${err.message}`;
    return fallback;
  };

  // Step 1: Send 6-digit OTP to email
  const handleSendOtp = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setInfoMessage("");

    const cleanEmail = email.trim();
    if (!cleanEmail) {
      setErrorMessage("Please enter your email address.");
      return;
    }

    try {
      setLoading(true);
      const { data } = await api.post("/auth/forgot-password", { email: cleanEmail });
      setInfoMessage(data?.message || "6-digit OTP sent to your email.");
      setStep("otp");
    } catch (err) {
      setErrorMessage(getServerError(err, "Failed to send OTP. Please try again."));
    } finally {
      setLoading(false);
    }
  };

  // Step 2: Verify 6-digit OTP
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setInfoMessage("");

    const cleanOtp = otp.trim();
    if (!/^\d{6}$/.test(cleanOtp)) {
      setErrorMessage("Please enter a valid 6-digit numeric OTP.");
      return;
    }

    try {
      setLoading(true);
      const { data } = await api.post("/auth/verify-otp", {
        email: email.trim(),
        otp: cleanOtp,
      });
      setInfoMessage(data?.message || "OTP verified. Set your new password.");
      setStep("password");
    } catch (err) {
      setErrorMessage(getServerError(err, "OTP was incorrect."));
    } finally {
      setLoading(false);
    }
  };

  // Step 3: Set and update new password
  const handleResetPassword = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setInfoMessage("");

    if (newPassword.length < 6) {
      setErrorMessage("New password must be at least 6 characters long.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setErrorMessage("New password and confirm password do not match.");
      return;
    }

    try {
      setLoading(true);
      const { data } = await api.post("/auth/reset-password", {
        email: email.trim(),
        otp: otp.trim(),
        newPassword,
      });
      setInfoMessage(data?.message || "Password updated successfully!");
      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (err) {
      setErrorMessage(getServerError(err, "Failed to update password."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto my-12 bg-slate-900/90 border border-slate-700/80 rounded-xl p-6 shadow-xl text-white">
      <h2 className="text-2xl font-semibold mb-1">Forgot Password</h2>
      <p className="text-sm text-slate-400 mb-5">
        {step === "email" && "Enter your registered email to receive a 6-digit OTP."}
        {step === "otp" && `Enter the 6-digit OTP sent to ${email}.`}
        {step === "password" && "OTP verified. Enter your new password below."}
      </p>

      {infoMessage && (
        <div className="mb-4 px-3.5 py-2.5 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-sm">
          {infoMessage}
        </div>
      )}

      {errorMessage && (
        <div className="mb-4 px-3.5 py-2.5 rounded-lg bg-red-500/15 border border-red-500/40 text-red-300 text-sm">
          {errorMessage}
        </div>
      )}

      {step === "email" && (
        <form onSubmit={handleSendOtp} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-3.5 py-2.5 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-amber-500"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 px-4 rounded-lg font-semibold bg-amber-500 hover:bg-amber-400 text-slate-950 transition cursor-pointer disabled:opacity-50"
          >
            {loading ? "Sending OTP..." : "Send OTP"}
          </button>
        </form>
      )}

      {step === "otp" && (
        <form onSubmit={handleVerifyOtp} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">
              6-Digit OTP
            </label>
            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              required
              value={otp}
              onChange={(e) => {
                setOtp(e.target.value.replace(/\D/g, ""));
                if (errorMessage) setErrorMessage("");
              }}
              placeholder="123456"
              className="w-full px-3.5 py-2.5 rounded-lg bg-slate-800 border border-slate-700 text-white tracking-widest text-center text-lg focus:outline-none focus:border-amber-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 px-4 rounded-lg font-semibold bg-amber-500 hover:bg-amber-400 text-slate-950 transition cursor-pointer disabled:opacity-50"
          >
            {loading ? "Verifying OTP..." : "Verify OTP"}
          </button>

          <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
            <button
              type="button"
              onClick={() => {
                setStep("email");
                setOtp("");
                setErrorMessage("");
              }}
              className="hover:text-amber-400 cursor-pointer"
            >
              Change Email
            </button>
            <button
              type="button"
              disabled={loading}
              onClick={handleSendOtp}
              className="hover:text-amber-400 cursor-pointer"
            >
              Resend OTP
            </button>
          </div>
        </form>
      )}

      {step === "password" && (
        <form onSubmit={handleResetPassword} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">
              New Password
            </label>
            <input
              type="password"
              required
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="At least 6 characters"
              className="w-full px-3.5 py-2.5 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">
              Confirm New Password
            </label>
            <input
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter new password"
              className="w-full px-3.5 py-2.5 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-amber-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 px-4 rounded-lg font-semibold bg-amber-500 hover:bg-amber-400 text-slate-950 transition cursor-pointer disabled:opacity-50"
          >
            {loading ? "Updating Password..." : "Update Password"}
          </button>
        </form>
      )}

      <div className="mt-5 text-center text-sm text-slate-400">
        <Link to="/login" className="text-amber-400 hover:underline">
          Back to Sign In
        </Link>
      </div>
    </div>
  );
};

export default ForgotPassword;
