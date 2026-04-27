//Läser in databasanslutningar från env-fil
require('dotenv').config();

//Hämtar Express och CORS
const express = require("express");
const cors = require("cors");

//Läsa in routes
const workExpRoute = require("./routes/workexp");

//Startar applikation
const app = express();

//Middlewares
app.use(cors()); // Tillåter anrop från andra domäner
app.use(express.json()); //Omvandlar JSON-data till JS.

//Kopplar till route
app.use("/workexp", workExpRoute);

app.get("/", (req, res) => {
    res.json({message: "Api is running"});

});

app.listen(process.env.PORT, () => {
    console.log("Server started on: " + process.env.PORT);
})



