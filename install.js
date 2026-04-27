//Hämtar anslutning från db.js
const db = require('./db');

//Skapar tabell till databasen
function createTable() {

    //Tar bort tabellen den redan är skapad
    db.query("DROP TABLE IF EXISTS workexp", (error) => {
        if (error) {
            console.error("Could not drop table :" + error);
        }

        //Skapar tabell
        db.query(`CREATE TABLE IF NOT EXISTS workexp(
            id INT AUTO_INCREMENT PRIMARY KEY,
            companyname VARCHAR(40) NOT NULL,
            jobtitle VARCHAR(40) NOT NULL,
            location VARCHAR(40),
            startdate DATE,
            enddate DATE,
            description TEXT NOT NULL,
            created TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        
            )`, (error) => {
                if (error) {
                    console.error("Could not create table: " + error);
                }
                 console.log("Table created successfully!");
            });
    });

   

}
//Anropar funktionen
createTable();