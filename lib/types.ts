// lib/types.ts

/** 
 * Three possible user roles: 
 *  - no role (not logged in)
 *  - coordinator 
 *  - depot_staff 
 */
export type UserRoles = "coordinator" | "depot_staff";


export interface Equipment {
    id: number;
    name: string; 
    description: string;
} 


export type EquipmentRequest = {
    itemId: number;
    requestedBy: string;
    dept: string;
    contactEmail: string;
    startDate: string;
    endDate: string;
    reasonOrEvent: string;
    notes?: string;
};