import { getAllEquipment } from "@/lib/getAllEquipment";
import { RequestForm } from "./RequestForm";


export default async function EquipmentPage() {
    const allEquipment = await getAllEquipment();

    return (
        <>
            <h1>Request Equipment</h1>
            <RequestForm allEquipment={allEquipment} />
        </>
    )
}