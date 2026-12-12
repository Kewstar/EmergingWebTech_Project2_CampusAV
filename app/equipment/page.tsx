import { getAllEquipment } from "@/lib/getAllEquipment";

export const revalidate = 60;

export default async function EquipmentPage() {
    const allEquipment = await getAllEquipment();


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
