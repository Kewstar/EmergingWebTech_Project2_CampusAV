import { openDB } from "@/lib/openDB";
import { RequestFullData, RequestWithItem } from "@/lib/types";
import Link from "next/link";


interface EquipmentStatusPageProps {
    params: Promise<{ trackingCode: string }> 
}

export default async function EquipmentStatusPage({ params }: EquipmentStatusPageProps) {
    const { trackingCode } = await params;
    const db = await openDB();

    const data = await db.get<RequestWithItem>(`
        SELECT 
            r.*, 
            e.name AS itemName,
            e.description AS itemDescription
        FROM requests r
        JOIN equipment e ON e.id = r.itemId
        WHERE r.trackingCode = ?`,
        [trackingCode.toUpperCase()]
    );

    if (!data) {
        return (
            <div>
                <h1>Item Not Found</h1>
                <p>No item found with the tracking code: {trackingCode}.</p>
                <Link href="/status">
                    <button type="button">Back to Search</button>
                </Link>
            </div>
        );
    }

    return (
        <div>
            <h2>Request {data.trackingCode}</h2>

            <table>
                <tbody>
                    <tr>
                        <th>Item</th>
                        <td>{data.itemName}</td>
                    </tr>
                    <tr>
                        <th>Description</th>
                        <td>{data.itemDescription}</td>
                    </tr>
                    <tr>
                        <th>Status</th>
                        <td>{data.status}</td>
                    </tr>
                    <tr>
                        <th>Requested On</th>
                        <td>{data.dateRequested}</td>
                    </tr>
                    <tr>
                        <th>Needed</th>
                        <td>{data.startDate} to {data.endDate}</td>
                    </tr>
                    <tr>
                        <th>Reason / Event</th>
                        <td>{data.reasonOrEvent}</td>
                    </tr>
                    <tr>
                        <th>Picked Up</th>
                        <td>{data.pickedUp ? "Yes" : "No"}</td>
                    </tr>
                    <tr>
                        <th>Returned</th>
                        <td>{data.returned ? "Yes" : "No"}</td>
                    </tr>
                    <tr>
                        <th>Notes</th>
                        <td>{data.notes || "None"}</td>
                    </tr>
                </tbody>
            </table>

            <Link href="/status">Search another code</Link>
        </div>
    );
}


export async function generateStaticParams() {
    const db = await openDB();
    const rows: Pick<RequestFullData, "trackingCode">[] = await db.all(`
        SELECT trackingCode 
        FROM requests 
        ORDER BY id DESC 
        LIMIT 5`
    );
    
    return rows.map((row) => ({ 
        trackingCode: row.trackingCode 
    }));
}