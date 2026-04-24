//Hämtar MySql
const db = require("mysql");

//Läser in inställningar från env-fil
require('dotenv').config();

//Anslutningsinställningar till databasen
const connection = db.createConnection({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE
    /* ssl: {
         rejectUnauthorized: false,
     }, */
});

connection.connect((error) => {
    if (error) {
        console.error("Connection failed: " + error)
        return;
    }
    console.log("Connected to database!")
    createTable();
});

//Skapar tabell till databasen
function createTable() {

    //Tar bort tabellen den redan är skapad
    connection.query("DROP TABLE IF EXISTS workexp", (error) => {
        if (error) {
            console.error("Could not drop table :" + error);
        }

        //Skapar tabell
        connection.query(`CREATE TABLE IF NOT EXISTS workexp(
            id INT AUTO_INCREMENT PRIMARY KEY,
            companyname VARCHAR(40),
            jobtitle VARCHAR(40),
            location VARCHAR(40),
            startdate DATE,
            enddate DATE,
            description TEXT,
            created TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        
            )`, (error) => {
                if (error) {
                    console.error("Could not create table: " + error);
                }
            });
    });

    console.log("Table created successfully!");

}

