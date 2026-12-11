import { DefaultSession } from "next-auth";
import type { userRoles } from "./app/lib/types";

declare module "next-auth" {
    interface User {
        displayName?: string;
        role?: userRoles;
    }
    
    interface Session {
        user: {
        displayName?: string;
        role?: userRoles;
        } & DefaultSession["user"];
    }
}


declare module "next-auth/jwt" {
    interface JWT {
        displayName?: string;
        role?: userRoles;
    }
}