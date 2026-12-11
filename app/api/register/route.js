import bcrypt from "bcrypt";
import sqlite3 from "sqlite3";
import { open } from "sqlite";

async function openDB() {
  return open({
    filename: "./users.db",
    driver: sqlite3.Database
  });
}

export async function POST(request) {
  const body = await request.json();

  if (!body.email || !body.password || !body.displayName) {
    return Response.json({ error: "Email, password, and display name are required" }, { status: 400 });
  }

  const db = await openDB();

  const existing = await db.get("SELECT * FROM users WHERE email = ?", [body.email]);

  if (existing) {
    return Response.json({ error: "An account with that email already exists" }, { status: 400 });
  }

  const hash = await bcrypt.hash(body.password, 10);

  await db.run(
    "INSERT INTO users (email, password, displayName, memberSince, accessLevel) VALUES (?, ?, ?, ?, ?)",
    [body.email, hash, body.displayName, new Date().toISOString(), "member"]
  );

  return Response.json({ result: "Registration successful" });
}
