import { openDB } from "@/lib/openDB";
import { Equipment } from "@/lib/types";


export default async function EquipmentPage() {
    const db = await openDB();
    const allEquipment: Equipment[] = await db.all(`
        SELECT *
        FROM equipment
        ORDER BY name
    `);


    return (
        <div>
            <h1>Available Equipment</h1>
            <table>
                <thead>
                    <tr>
                        <th>Item</th>
                        <th>Description</th>
                    </tr>
                </thead>
                <tbody>
                    {allEquipment.map( equipment => (
                        <tr key={equipment.id}>
                            <td>{equipment.name}</td>
                            <td>{equipment.description}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
