import React, { useState } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";

function ResetPassword() {
  const [newPassword, setNewPassword] = useState("");
  const [msg, setMsg] = useState("");
  const { token } = useParams();

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await axios.post("/api/auth/reset-password", { token, newPassword });
      setMsg(res.data.msg || "Your password has been reset.");
    } catch (err) {
      setMsg(err.response?.data?.msg || "Reset failed");
    }
  };

  return (
    <div style={{
      minHeight: "100vh", background: "#111", color: "#fff", display: "flex",
      alignItems: "center", justifyContent: "center"
    }}>
      <form
        onSubmit={handleSubmit}
        style={{
          background: "#222", padding: 32, borderRadius: 8, width: 320,
          display: "flex", flexDirection: "column", gap: 16
        }}
      >
        <h2 style={{ textAlign: "center", fontWeight: "normal" }}>Reset Password</h2>
        <label style={{ fontWeight: "normal" }}>
          New Password
          <input
            type="password"
            value={newPassword}
            onChange={e => setNewPassword(e.target.value)}
            required
            style={{ width: "100%", padding: 10, marginTop: 4, background: "#111", color: "#fff", border: "1px solid #555", borderRadius: 4, fontFamily: "sans-serif" }}
          />
        </label>
        <button
          type="submit"
          style={{ background: "#fff", color: "#111", padding: 10, border: "none", borderRadius: 4, cursor: "pointer", fontFamily: "sans-serif" }}
        >
          Reset Password
        </button>
        <div style={{ textAlign: "center", fontSize: "0.9em" }}>
          <Link style={{ color: "#fff", textDecoration: "underline" }} to="/">Back to login</Link>
        </div>
        {msg && <div style={{ marginTop: 10, color: "orange", textAlign: "center" }}>{msg}</div>}
      </form>
    </div>
  );
}

export default ResetPassword;
