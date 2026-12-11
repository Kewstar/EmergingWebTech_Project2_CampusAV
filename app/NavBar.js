"use client";

import { useSession, signOut } from "next-auth/react";
import Link from "next/link";

export default function NavBar() {
  const { data: session, status } = useSession();

  return (
    <nav style={{ padding: "1rem", borderBottom: "1px solid #ccc", textAlign: "center" }}>
      <Link href="/">Home</Link>
      {" | "}
      <Link href="/server-protected">Server-Protected</Link>
      {" | "}
      <Link href="/client-protected">Client-Protected</Link>
      {" | "}
      <Link href="/settings">Settings</Link>
      {" | "}
      {status === "authenticated" && session.user.accessLevel === "admin" && (
        <>
          <Link href="/admin">Admin</Link>
          {" | "}
        </>
      )}

      {status === "authenticated" ? (
        <button onClick={() => signOut({ callbackUrl: "/" })}>Logout</button>
      ) : (
        <>
          <Link href="/login">Login</Link>
          {" | "}
          <Link href="/register">Register</Link>
        </>
      )}
    </nav>
  );
}
