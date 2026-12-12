import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import Link from "next/link";
import { openDB } from "@/lib/openDB";
import { PendingItemRequest, RequestFullData, RequestWithItem } from "@/lib/types";
import { PendingItemRequests } from "./PendingItemRequests";


export default async function CoordinatorPage() {
    const session = await getServerSession(authOptions);

    if ( (!session) || (session.user.role !== "coordinator") ) {
        return (
            <div>
                <h2>This page is for Coordinators only.</h2>
                <Link href="/login">Back to Login</Link>
            </div>
        );
    }


    const db = await openDB(); 

    const undecidedRequests = await db.all<RequestWithItem[]>(`
        SELECT
            r.*,
            e.name AS itemName,
            e.description AS itemDescription
        FROM requests r
        JOIN equipment e ON e.id = r.itemId
        WHERE r.status = 'pending'
        ORDER BY r.startDate ASC
    `);

    
    const approvedRequests = await db.all<RequestFullData[]>(`
        SELECT *
        FROM requests
        WHERE status = 'approved' AND returned = 0
    `);


    const requestsToReview: PendingItemRequest[] = [];

    for (const request of undecidedRequests) {

        
        let hasConflict = false;

        for (const other of approvedRequests) {
            if (hasOverlaps(request, other)) {
                hasConflict = true;
                break;
            }
        }

        
        requestsToReview.push({ ...request, hasConflict });
    }


    return (
        <div>
            <h2>Pending Requests</h2>
            <PendingItemRequests requests={requestsToReview} />
        </div>
    );
}



function hasOverlaps(pendingRequest: RequestWithItem, approvedRequest: RequestFullData): boolean {
    const sameItem = (approvedRequest.itemId === pendingRequest.itemId);
    const startsBeforeEnd = (approvedRequest.startDate <= pendingRequest.endDate);
    const endsAfterStart = (approvedRequest.endDate >= pendingRequest.startDate);

    return ( (sameItem) && (startsBeforeEnd) && (endsAfterStart) );
}