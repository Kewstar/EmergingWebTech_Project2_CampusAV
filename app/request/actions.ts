"use server";

import { randomBytes } from "crypto";
// import { revalidatePath } from "next/cache";
import { openDB } from "@/lib/openDB";
import { EquipmentRequest } from "@/lib/types";


export async function submitRequest(data: EquipmentRequest): Promise<string> {
    // 4 random bytes = 8 hex digits
    const trackingCode = randomBytes(4).toString("hex").toUpperCase();
    const dateRequested = new Date().toLocaleDateString("en-CA");  // "YYYY-MM-DD"

    const db = await openDB();
    await db.run(`
        INSERT INTO requests (
            itemId, requestedBy, dept, contactEmail,
            dateRequested, startDate, endDate, reasonOrEvent,
            status, trackingCode, notes
        )
        VALUES ( ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ? )`,
        [
            data.itemId, 
            data.requestedBy, 
            data.dept, 
            data.contactEmail,
            dateRequested, 
            data.startDate, 
            data.endDate, 
            data.reasonOrEvent,
            "pending", 
            trackingCode, 
            data.notes ?? null
        ]
    );

    // revalidatePath("/coordinators");

    return trackingCode;
}