// lib/types.ts

/** 
 * Three possible user roles: 
 *  - no role (not logged in)
 *  - coordinator 
 *  - depot_staff 
 */
export type UserRoles = "coordinator" | "depot_staff";


export interface AppSettings {
    apiEnabled: 0 | 1;
}


export interface Equipment {
    id: number;
    name: string; 
    description: string;
} 


/** Full data shape of the requests table. */
export interface RequestFullData {
    id: number;
    itemId: number;
    requestedBy: string;
    dept: string;
    contactEmail: string;

    dateRequested: string;
    startDate: string;
    endDate: string;
    reasonOrEvent: string;

    status: string;
    pickedUp: 0 | 1;
    returned: 0 | 1;

    trackingCode: string;
    notes: string | null;
}



export interface EquipmentRequest extends Omit<
    RequestFullData,
    "id" | "dateRequested" | "status" | "pickedUp" | "returned" | "trackingCode" | "notes"
> {
    notes?: string;
}


/** Request data + plus the name & description of the equipment being requsted. */
export type RequestWithItem = RequestFullData & {
    itemName: string;
    itemDescription: string;
};


export type PendingItemRequest = RequestWithItem & {
    hasConflict: boolean;
}


export type requestStatus = "approved" | "denied";