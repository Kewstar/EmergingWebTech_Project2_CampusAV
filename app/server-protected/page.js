import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import Link from "next/link";

export default async function ServerProtectedPage() {
  const session = await getServerSession(authOptions);

  console.log(session);

  if (!session) {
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
      <h2>Server-Protected Page</h2>
      <p>Welcome, {session.user.email}</p>
      <Link href="/">Public Page</Link><br />
      <Link href="/client-protected">Client-Protected Page</Link>
    </div>
  );
}
