import { openDB } from "@/lib/openDB";
import { AppSettings } from "./types";


export async function getSettings(): Promise<AppSettings> {
    const db = await openDB();
    const settings = await db.get<AppSettings>(`
        SELECT apiEnabled 
        FROM settings 
        WHERE id = 1`
    );

    return settings ?? { apiEnabled: 0 };
}