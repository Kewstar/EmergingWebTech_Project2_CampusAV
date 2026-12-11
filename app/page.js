import Link from "next/link";

export default function HomePage() {
  return (
    <div style={{ textAlign: "center", marginTop: "3rem" }}>
      <h2>Welcome to the Public Page</h2>
      <p>This page is accessible by anyone.</p>
      <Link href="/login">Login</Link><br />
      <Link href="/server-protected">Server-Protected Page</Link><br />
      <Link href="/client-protected">Client-Protected Page</Link>
    </div>
  );
}