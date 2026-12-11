import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import sqlite3 from "sqlite3";
import { open } from "sqlite";
import Link from "next/link";

async function openDB() {
  return open({
    filename: "./users.db",
    driver: sqlite3.Database
  });
}

export default async function SettingsPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    return (
      <div style={{ textAlign: "center", marginTop: "3rem" }}>
        <h2>Access Denied</h2>
        <p>You must be logged in to view this page.</p>
        <Link href="/login">Go to Login</Link>
      </div>
    );
  }

  const db = await openDB();
  const user = await db.get("SELECT * FROM users WHERE email = ?", [session.user.email]);

  return (
    <div style={{ textAlign: "center", marginTop: "3rem" }}>
      <h2>Settings</h2>
      <p>Display Name: {user.displayName}</p>
      <p>Email: {user.email}</p>
      <p>Member Since: {new Date(user.memberSince).toLocaleDateString()}</p>
      <Link href="/">Public Page</Link>
    </div>
  );
}
