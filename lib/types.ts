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