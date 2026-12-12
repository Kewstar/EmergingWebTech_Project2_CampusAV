import { PendingItemRequest } from "@/lib/types";
import { approveRequest, denyRequest } from "./actions";


interface PendingItemRequestsProps {
    requests: PendingItemRequest[]
}

export function PendingItemRequests({ requests }: PendingItemRequestsProps) {
    if (requests.length === 0) 
        return <p>All requests have been dealt with.</p>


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
                    <th>Reason / Event</th>
                    <th>Notes</th>
                    <th>Conflict</th>
                    <th>Decision</th>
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
                        <td>{request.reasonOrEvent}</td>
                        <td>{request.notes || "None"}</td>
                        <td>{request.hasConflict ? "Overlaps an approved request" : "None"}</td>
                        
                        <td>
                            <form action={approveRequest}>
                                <input type="hidden" name="requestId" value={request.id} />
                                <button type="submit">Approve</button>
                            </form>
                            <form action={denyRequest}>
                                <input type="hidden" name="requestId" value={request.id} />
                                <button type="submit">Deny</button>
                            </form>
                        </td>

                    </tr>
                )}
            </tbody>
        </table>
    );
}