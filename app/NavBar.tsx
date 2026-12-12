"use client";

import { useSession, signOut } from "next-auth/react";
import Link from "next/link";

export default function NavBar() {
    const { data: session, status } = useSession();
    const isAuthenticated = (status === "authenticated");
    const isDepotStaff = (session?.user?.role === "depot_staff");
    const isCoordintor = (session?.user?.role === "coordinator");

    return (
        <nav style={{ padding: "1rem", borderBottom: "1px solid #ccc", textAlign: "center" }}>
            <Link href="/">Home</Link>
            <Link href={"/equipment"}>Equipment</Link>
            <Link href={"/request"}>Request Equipment</Link>
            <Link href={"/status"}>Search Equipment Status</Link>

            <Link href="/server-protected">Server-Protected</Link>
            <Link href="/client-protected">Client-Protected</Link>
            <Link href="/settings">Settings</Link>

            {isAuthenticated && isDepotStaff && (
                <Link href="/depot_staff">Depot Staff</Link>
            )}

            {isAuthenticated && isCoordintor && (
                <Link href="/coordinator">Coordinator</Link>
            )}

            {isAuthenticated ? (
                <button onClick={() => signOut({ callbackUrl: "/" })}>Logout</button>
            ) : (
                <>
                  <Link href="/login">Login</Link>
                </>
            )}
        </nav>
    );
}
