"use client";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";

export default function ClientProtectedPage() {
  const { data: session, status } = useSession();

  console.log(session);

  if (status === "loading") return <p>Loading...</p>;

  if (status == "unauthenticated") {
    return (
      <div style={{ textAlign: "center", marginTop: "3rem" }}>
        <h2>Access Denied</h2>
        <p>You must be logged in to view this page.</p>
        <Link href="/login">Go to Login</Link>
      </div>
    );
  }

  return (
    <div style={{ textAlign: "center", marginTop: "3rem" }}>
      <h2>Client-Protected Page</h2>
      <p>Welcome, {session.user.displayName}</p>
      <button onClick={() => signOut()}>Logout</button><br />
      <Link href="/">Public Page</Link><br />
      <Link href="/server-protected">Server-Protected Page</Link>
    </div>
  );
}
