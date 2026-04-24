//Hämtar MySql
const mysql = require("mysql");

//Läser in inställningar från env-fil
require('dotenv').config();

//Anslutningsinställningar till databasen
const connection = mysql.createConnection({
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
    
});

module.exports = connection;