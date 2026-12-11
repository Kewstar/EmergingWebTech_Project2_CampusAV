const sqlite3 = require('sqlite3');
const sqlite = require('sqlite');
const bcrypt = require("bcrypt");

// Open a connection to SQLite database
async function openDB() {
  return sqlite.open({
    filename: './users.db',
    driver: sqlite3.Database
  });
}

// Initialize DB, including a test user 
async function initDB() {
  const db = await openDB();

  await db.exec(`
      DROP TABLE IF EXISTS users
  `);

  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE,
      password TEXT,
      displayName TEXT,
      memberSince TEXT,
      accessLevel TEXT
    )
  `);

  // Create a test user with test@example.com and password123
  const hash = await bcrypt.hash("password123", 10);
  await db.run(
    "INSERT INTO users (email, password, displayName, memberSince, accessLevel) VALUES (?, ?, ?, ?, ?)",
    ["test@example.com", hash, "Test User", new Date().toISOString(), "member"]
  );
  console.log("User created: test@example.com / password123");

  // Create a second test user with the "admin" access level, so role-based
  // access can actually be tested
  const adminHash = await bcrypt.hash("adminpass", 10);
  await db.run(
    "INSERT INTO users (email, password, displayName, memberSince, accessLevel) VALUES (?, ?, ?, ?, ?)",
    ["admin@example.com", adminHash, "Site Admin", new Date().toISOString(), "admin"]
  );
  console.log("User created: admin@example.com / adminpass");
}

initDB();
