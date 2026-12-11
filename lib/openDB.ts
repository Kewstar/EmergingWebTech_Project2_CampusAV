import sqlite3 from "sqlite3";
import { open } from "sqlite";

export async function openDB() {
    return open({
        filename: "./mohawk_av_equipment.db",
        driver: sqlite3.Database
    });
}