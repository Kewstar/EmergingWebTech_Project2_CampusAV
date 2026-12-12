import { RequestWithItem } from "@/lib/types";
import { markAsPickedUp, markAsReturned } from "./actions";

interface DepotRequestsTableProps {
    requests: RequestWithItem[];
    action: "pickup" | "return";
}

export function DepotRequestsTable({ requests, action }: DepotRequestsTableProps) {
    if (requests.length === 0) {
        return <p>Nothing here right now.</p>;
    }

    const formAction = (action === "pickup") ? markAsPickedUp : markAsReturned;
    const buttonText = (action === "pickup") ? "Mark Picked Up" : "Mark Returned";

    return (
        <table>
            <thead>
                <tr>
                    <th>Tracking Code</th>
                    <th>Item</th>
                    <th>Requested By</th>
                    <th>Department</th>
                    <th>Contact</th>
                    <th>Dates</th>
                    <th>Notes</th>
                    <th></th>
                </tr>
            </thead>
            <tbody>
                {requests.map(request =>
                    <tr key={request.id}>
                        <td>{request.trackingCode}</td>
                        <td>{request.itemName}</td>
                        <td>{request.requestedBy}</td>
                        <td>{request.dept}</td>
                        <td>{request.contactEmail}</td>
                        <td>{request.startDate} to {request.endDate}</td>
                        <td>{request.notes || "None"}</td>
                        <td>
                            <form action={formAction}>
                                <input type="hidden" name="requestId" value={request.id} />
                                <button type="submit">{buttonText}</button>
                            </form>
                        </td>
                    </tr>
                )}
            </tbody>
        </table>
    );
}