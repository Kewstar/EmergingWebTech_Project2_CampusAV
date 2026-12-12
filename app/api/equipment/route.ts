import { getSettings } from "@/lib/settings";
import { getAllEquipment } from "@/lib/getAllEquipment";

export const dynamic = "force-dynamic";

export async function GET() {
    const settings = await getSettings();

    if (!settings.apiEnabled) {
        return Response.json({ 
            error: "The API is currently disabled." }, 
            { status: 503 }
        );
    }

    const equipment = await getAllEquipment();
    return Response.json(equipment);
}