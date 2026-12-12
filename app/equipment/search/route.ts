import { NextRequest } from "next/server";
import { getSettings } from "@/lib/settings";
import { openDB } from "@/lib/openDB";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
    const settings = await getSettings();

    if (!settings.apiEnabled) {
        return Response.json({ 
            error: "The API is currently disabled" }, 
            { status: 503 }
        );
    }

    const name = request.nextUrl.searchParams.get("name");

    if (!name) {
        return Response.json({ 
            error: "Error: Missing 'name' Query Parameter" }, 
            { status: 400 }
        );
    }

    const db = await openDB();
    const results = await db.all(`
        SELECT *
        FROM equipment
        WHERE name LIKE ?`,
        [`%${name}%`]
    );

    return Response.json(results);
}