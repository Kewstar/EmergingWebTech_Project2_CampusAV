import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import Link from "next/link";
import { openDB } from "@/lib/openDB";
import { RequestWithItem } from "@/lib/types";
import { DepotRequestsTable } from "./DepotRequestsTable";

export default async function DepotPage() {
    const session = await getServerSession(authOptions);
    if ( (!session) || (session.user.role !== "depot_staff") ) {
        return (
            <div>
                <h2>This page is for Depot Staff only.</h2>
                <Link href="/login">Back to Login</Link>
            </div>
        );
    }

    const db = await openDB();

    const awaitingPickup = await db.all<RequestWithItem[]>(`
        SELECT
            r.*,
            e.name AS itemName,
            e.description AS itemDescription
        FROM requests r
        JOIN equipment e ON e.id = r.itemId
        WHERE r.status = 'approved' AND r.pickedUp = 0
        ORDER BY r.startDate ASC
    `);

    const checkedOut = await db.all<RequestWithItem[]>(`
        SELECT
            r.*,
            e.name AS itemName,
            e.description AS itemDescription
        FROM requests r
        JOIN equipment e ON e.id = r.itemId
        WHERE r.pickedUp = 1 AND r.returned = 0
        ORDER BY r.endDate ASC
    `);

    return (
        <div>
            <h2>Awaiting Pickup</h2>
            <DepotRequestsTable requests={awaitingPickup} action="pickup" />

            <h2>Currently Checked Out</h2>
            <DepotRequestsTable requests={checkedOut} action="return" />
        </div>
    );
}