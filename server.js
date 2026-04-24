//Läser in databasanslutningar från env-fil
require('dotenv').config();

//Hämtar Express och CORS
const express = require("express");
const cors = require("cors");

//Startar applikation
const app = express();

//Middlewares
app.use(cors()); // Tillåter anrop från andra domäner
app.use(express.json()); //Omvandlar JSON-data till JS.

app.listen(process.env.PORT, () => {
    console.log("Server started on: " + process.env.PORT);
})



