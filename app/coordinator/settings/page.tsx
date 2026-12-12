import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import Link from "next/link";
import { getSettings } from "@/lib/settings";
import { setApiEnabled } from "./actions";

export default async function CoordinatorSettingsPage() {
    const session = await getServerSession(authOptions);

    if ( (!session) || (session.user.role !== "coordinator") ) {
        return (
            <div>
                <h2>This page is for Coordinators only.</h2>
                <Link href="/login">Back to Login</Link>
            </div>
        );
    }

    const settings = await getSettings();
    const isEnabled = (settings.apiEnabled === 1);

    return (
        <div>
            <h2>Settings</h2>
            <p>Public API is currently: <strong>{isEnabled ? "Enabled" : "Disabled"}</strong></p>

            <form action={setApiEnabled}>
                <input type="hidden" name="enabled" value={isEnabled ? "0" : "1"} />
                <button type="submit">{isEnabled ? "Disable API" : "Enable API"}</button>
            </form>
        </div>
    );
}