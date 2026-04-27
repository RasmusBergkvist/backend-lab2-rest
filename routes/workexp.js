//Hämtar express och databasanslutning
const express = require("express");
const db = require("../db");

//Skapar router till endpoints
const router = express.Router();

//Route om hämtar allt i tabellen workexp
router.get("/", (req, res) => {
    db.query("SELECT * FROM workexp", (error, result) => {

        //Vid fel skickas status 500 som felmeddelande.
        if (error) {
            return res.status(500).json({ message: "Could get table" });
        }

        //Om tabellen är tom.
        if (error) {
            return res.status(404).json({ message: "No posts found" });
        }

        res.json(result);
    });

});

//Post data
router.post("/", (req, res) => {
    const { companyname, jobtitle, location, startdate, enddate, description } = req.body;

    const errors = [];

    //Valdering
    if (!companyname) errors.push(" companyname");
    if (!jobtitle) errors.push(" jobtitle");
    if (!location) errors.push(" location");
    if (!startdate) errors.push(" startdate");
    if (!description) errors.push(" description");

    //Vid fel skickas status 400 som felmeddelande med vilken värden som saknas.
    if (errors.length > 0) {
        return res.status(400).json({ message: `Fill in required fields: ${errors}.` });
    }

    db.query(
        `INSERT INTO workexp(companyname, jobtitle, location, startdate, enddate, description) 
            VALUES(?,?,?,?,?,?)`,
        [companyname, jobtitle, location, startdate, enddate, description],
        
        (error, result) => {

            if (error) {

                //Vid fel skickas statusmeddelaned 500 Internal server error. 
                console.error(error);
                res.status(500).json({ message: "Could not insert data into table" });
            }

            //Vid ok skickas statusmeddelande 201 Created.
            res.status(201).json({ id: result.insertId, ...req.body });


        });
    
});

//Exportera route
module.exports = router;

