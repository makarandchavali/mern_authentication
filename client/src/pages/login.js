import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await axios.post("/api/auth/login", { username, password });
      setMsg(res.data.msg || "Logged in!");
    } catch (err) {
      setMsg(err.response?.data?.msg || "Login failed");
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
        <h2 style={{ textAlign: "center", fontWeight: "normal" }}>Login</h2>
        <label style={{ fontWeight: "normal" }}>
          Username
          <input
            type="text"
            value={username}
            autoComplete="username"
            onChange={e => setUsername(e.target.value)}
            required
            style={{ width: "100%", padding: 10, marginTop: 4, background: "#111", color: "#fff", border: "1px solid #555", borderRadius: 4, fontFamily: "sans-serif" }}
          />
        </label>
        <label style={{ fontWeight: "normal" }}>
          Password
          <input
            type="password"
            value={password}
            autoComplete="current-password"
            onChange={e => setPassword(e.target.value)}
            required
            style={{ width: "100%", padding: 10, marginTop: 4, background: "#111", color: "#fff", border: "1px solid #555", borderRadius: 4, fontFamily: "sans-serif" }}
          />
        </label>
        <button
          type="submit"
          style={{ background: "#fff", color: "#111", padding: 10, border: "none", borderRadius: 4, cursor: "pointer", fontFamily: "sans-serif" }}
        >
          Login
        </button>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.9em" }}>
          <Link style={{ color: "#fff", textDecoration: "underline" }} to="/forgot-password">Forgot Password?</Link>
          <Link style={{ color: "#fff", textDecoration: "underline" }} to="/signup">Sign up</Link>
        </div>
        {msg && <div style={{ marginTop: 10, color: "orange", textAlign: "center" }}>{msg}</div>}
      </form>
    </div>
  );
}

export default Login;
