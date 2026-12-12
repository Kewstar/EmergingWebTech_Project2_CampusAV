"use server"

import { requireRole } from "@/lib/auth";
import { openDB } from "@/lib/openDB";
import { requestStatus } from "@/lib/types";
import { revalidatePath } from "next/cache";


async function handleRequest(
    requestId: number, newStatus: requestStatus
) {
    await requireRole("coordinator");
    const db = await openDB();

    const request = await db.get<{ trackingCode: string }>(`
        SELECT trackingCode
        FROM requests 
        WHERE id = ? AND status = 'pending'`,
        [requestId]
    );

    if (!request) {
        throw new Error("Request not found or already decided");
    }

    await db.run(`
        UPDATE requests
        SET status = ?
        WHERE id = ?`,
        [newStatus, requestId]
    );

    revalidatePath("/coordinator");
    revalidatePath("/depot_staff");
    revalidatePath(`/status/${request.trackingCode}`);
}


export async function approveRequest(formData: FormData) {
    const requestId = Number(formData.get("requestId"));
    
    await handleRequest(requestId, "approved");
}


export async function denyRequest(formData: FormData) {
    const requestId = Number(formData.get("requestId"));
    
    await handleRequest(requestId, "denied");
}