import { openDB } from "@/lib/openDB";
import { Equipment } from "./types";


export async function getAllEquipment() {
    const db = await openDB();
    
    const allEquipment: Equipment[] = await db.all(`
        SELECT *
        FROM equipment
        ORDER BY name
    `);

    return allEquipment;
}