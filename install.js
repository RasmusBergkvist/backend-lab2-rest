//Hämtar anslutning från db.js
const connection = require('./db');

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
//Anropar funktionen
createTable();