import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcrypt";
import sqlite3 from "sqlite3";
import { open } from "sqlite";

async function openDB() {
  return open({
    filename: "./users.db",
    driver: sqlite3.Database
  });
}

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {

        const db = await openDB();

        // Try to find user by email
        const user = await db.get("SELECT * FROM users WHERE email = ?", [
          credentials.email
        ]);

        if (!user) {
          console.log("No user found for", credentials.email);
          return null;
        }

        // Compare passwords
        const valid = await bcrypt.compare(credentials.password, user.password);
        if (!valid) {
          console.log("Invalid password");
          return null;
        }

        console.log("Login successful:", user.email);
        return {
          id: user.id,
          email: user.email,
          displayName: user.displayName,
          accessLevel: user.accessLevel
        };
      }
    })
  ],

  session: {
    strategy: "jwt"
  },

  callbacks: {
    // copy the extra fields onto the token when the user first logs in
    async jwt({ token, user }) {
      if (user) {
        token.displayName = user.displayName;
        token.accessLevel = user.accessLevel;
      }
      return token;
    },
    // copy the extra fields from the token onto the session object
    async session({ session, token }) {
      session.user.displayName = token.displayName;
      session.user.accessLevel = token.accessLevel;
      return session;
    }
  },

  pages: {
    signIn: "/login"
  }
};

// Create the route handlers
const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
