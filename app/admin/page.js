import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import Link from "next/link";

export default async function AdminPage() {
  const session = await getServerSession(authOptions);

  if (!session || session.user.accessLevel !== "admin") {
    return (
      <div style={{ textAlign: "center", marginTop: "3rem" }}>
        <h2>Access Denied</h2>
        <p>You must be an admin to view this page.</p>
        <Link href="/">Public Page</Link>
      </div>
    );
  }

  return (
    <div style={{ textAlign: "center", marginTop: "3rem" }}>
      <h2>Admin Page</h2>
      <p>Welcome, {session.user.displayName}. Only admins can see this.</p>
      <Link href="/">Public Page</Link>
    </div>
  );
}
