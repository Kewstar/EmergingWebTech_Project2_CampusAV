"use server"

import { requireRole } from "@/lib/auth";
import { openDB } from "@/lib/openDB";
import { revalidatePath } from "next/cache"

async function refreshPages(trackingCode: string) {
    revalidatePath("/depot");
    revalidatePath("/coordinator");
    revalidatePath("/equipment");
    revalidatePath(`/equipment${trackingCode}`);
}


export async function markAsPickedUp(formData: FormData) {
    await requireRole("depot_staff");

    const requestId = Number(formData.get("requestId"));
    const db = await openDB();

    const request = await db.get<{ trackingCode: string }>(`
        SELECT trackingCode
        FROM requests
        WHERE id = ? AND status = 'approved' AND pickedUp = 0`,
        [requestId]    
    );

    if (!request) {
        throw new Error("Request not found, not approved, or already picked up");
    }
    
    await db.run(`
        UPDATE requests 
        SET pickedUp = 1 
        WHERE id = ?`, 
        [requestId]
    );
    await refreshPages(request.trackingCode);
}



export async function markAsReturned(formData: FormData) {
    await requireRole("depot_staff");

    const requestId = Number(formData.get("requestId"));
    const db = await openDB();

    // only items that are currently checked out
    const request = await db.get<{ trackingCode: string }>(`
        SELECT trackingCode
        FROM requests
        WHERE id = ? AND pickedUp = 1 AND returned = 0`,
        [requestId]
    );

    if (!request) {
        throw new Error("Request not found, not picked up yet, or already returned");
    }

    await db.run(`
        UPDATE requests 
        SET returned = 1 WHERE id = ?`, 
        [requestId]
    );
    await refreshPages(request.trackingCode);
}