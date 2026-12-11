"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();

    const validationErrors = [];

    if (email.length < 4) {
      validationErrors.push("Email must be at least 4 characters.");
    }

    if (!email.includes("@") || !email.split("@")[1] || !email.split("@")[1].includes(".")) {
      validationErrors.push("Email must be a valid email address.");
    }

    if (displayName.trim() === "") {
      validationErrors.push("Display name is required.");
    }

    if (password.length < 4) {
      validationErrors.push("Password must be at least 4 characters.");
    }

    if (password !== confirmPassword) {
      validationErrors.push("Password and confirm password must match.");
    }

    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors([]);
    setSubmitting(true);

    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, displayName })
    });

    const data = await res.json();

    setSubmitting(false);

    if (data.error) {
      setErrors([data.error]);
      return;
    }

    alert("You have been registered! Please log in.");
    router.push("/login");
  }

  return (
    <div style={{ maxWidth: 300, margin: "2rem auto" }}>
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Display Name"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
        />
        <br />
        <input
          type="text"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br />
        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
        <br />
        <button type="submit" disabled={submitting}>
          {submitting ? "Registering..." : "Register"}
        </button>
      </form>

      {errors.length > 0 && (
        <ul>
          {errors.map((error) => (
            <li key={error} style={{ color: "red" }}>{error}</li>
          ))}
        </ul>
      )}

      <p>Already registered? <Link href="/login">Login</Link></p>
    </div>
  );
}
