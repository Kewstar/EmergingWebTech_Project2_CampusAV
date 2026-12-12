const sqlite3 = require('sqlite3');
const sqlite = require('sqlite');
const bcrypt = require("bcrypt");


// Open a connection to SQLite database
async function openDB() {
    return sqlite.open({
        filename: './mohawk_av_equipment.db',
        driver: sqlite3.Database
    });
}


// INSERT COL ORDER: [email, password, displayName, role]
const usersToInsert = [
    [ "test@example.com",   "password123",  "Test User",    "coordinator" ],
    // Admin user so role-based access can actually be tested
    [ "admin@example.com",  "adminpass",    "Site Admin",   "depot_staff" ]
];


// INSERT COL ORDER: [name, description]
const equipmentToInsert = [
    [ "Epson Portable Projector",   `1080p LCD projector, 3,600 lumens, HDMI/VGA inputs. Includes carry case, power cable, and remote.`              ],
    [ "Laptop Cart (30 Units)",     `Locking mobile charging cart with 30 Windows laptops. Requires a key from the AV desk.`                         ],
    [ "Shure Wireless Mic Kit",     `Two handheld wireless microphones with receiver and spare AA batteries. Range approximately 90 m.`              ],
    [ "Portable PA Speaker",        `Battery-powered 12" speaker with built-in mixer, Bluetooth, and two XLR inputs. Runs about 8 hours per charge.` ],
    [ "Canon DSLR Camera Kit",      `Canon EOS Rebel with 18-55mm lens, two batteries, charger, 64 GB SD card, and padded bag.`                      ],
    [ "Video Tripod",               `Aluminum fluid-head tripod, extends to 165 cm. Fits most cameras and camcorders.`                               ],
    [ "Document Camera",            `USB/HDMI document camera with flexible arm and LED light for showing printed pages and objects.`                ],
    [ "Portable Projection Screen", `100" pull-up tripod screen, 16:9 ratio. Folds into a carry case for transport.`                                 ],
    [ "iPad Cart (20 Units)",       `Locking charging cart with 20 iPads and Apple Pencils. Must be returned to the AV desk the same day.`           ],
    [ "HDMI Adapter Kit",           `Adapters for USB-C, Mini DisplayPort, and Lightning to HDMI, plus a 5 m HDMI cable.`                            ]
];


function getInsertStmt(tableName, columns, placeholders) {
    return (
        `INSERT INTO ${tableName} (
            ${columns}
        ) 
        VALUES (${placeholders})`
    );
}





// Initialize DB, including a test user 
async function initDB() {
    const db = await openDB();



    await db.exec(`
        DROP TABLE IF EXISTS users
    `);
    await db.exec(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email TEXT UNIQUE,
            password TEXT,
            displayName TEXT,
            role TEXT
        )
    `);

    console.log();
    const userInsertStmt = getInsertStmt(
        "users", 
        "email, password, displayName, role", 
        "?, ?, ?, ?"
    );
    for (const [ email, password, displayName, role ] of usersToInsert) {
        const hashedPass = await bcrypt.hash(password, 10);

        await db.run(userInsertStmt, [ email, hashedPass, displayName, role ] );

        console.log(`User created: ${email} / ${password}`);
    }



    await db.exec(`
        DROP TABLE IF EXISTS requests    
    `);
    await db.exec(`
        CREATE TABLE IF NOT EXISTS requests (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            itemId INTEGER NOT NULL,
            requestedBy TEXT NOT NULL,
            dept TEXT NOT NULL,
            contactEmail TEXT NOT NULL,
            
            dateRequested TEXT NOT NULL,
            startDate TEXT NOT NULL,
            endDate TEXT NOT NULL,
            reasonOrEvent TEXT NOT NULL,
            
            status TEXT NOT NULL,
            pickedUp INTEGER NOT NULL DEFAULT 0,
            returned INTEGER NOT NULL DEFAULT 0,
            
            trackingCode TEXT UNIQUE NOT NULL,
            notes TEXT
        )
    `);
    


    await db.exec(`
        DROP TABLE IF EXISTS equipment
    `);
    await db.exec(`
        CREATE TABLE IF NOT EXISTS equipment(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            description TEXT NOT NULL
        )
    `);

    console.log();
    const equipmentInsertStmt = getInsertStmt(
        "equipment", 
        "name, description", 
        "?, ?"
    );
    for (const equipment of equipmentToInsert) {
        await db.run(equipmentInsertStmt, equipment);

        console.log(`Equipment created: ${equipment[0]}`);
    }


    await db.exec(`
        DROP TABLE IF EXISTS settings    
    `);
    await db.exec(`
        CREATE TABLE IF NOT EXISTS settings (
            id INTEGER PRIMARY KEY CHECK (id = 1),
            apiEnabled INTEGER NOT NULL DEFAULT 1
        )
    `);
    await db.run(`INSERT INTO settings (id, apiEnabled) VALUES (1, 1)`)



    await db.close();
}

initDB();
