"use server";

import { revalidatePath } from "next/cache";
import { openDB } from "@/lib/openDB";
import { requireRole } from "@/lib/auth";

export async function setApiEnabled(formData: FormData) {
    await requireRole("coordinator");

    const enabled = (formData.get("enabled") === "1") ? 1 : 0;

    const db = await openDB();
    await db.run(`
        UPDATE settings 
        SET apiEnabled = ? 
        WHERE id = 1`, 
        [enabled]
    );

    revalidatePath("/coordinator/settings");
}