//Hämtar express och databasanslutning
const express = require("express");
const db = require("../db");

//Skapar router till endpoints
const router = express.Router();


//Route som hämtar allt i tabellen workexp
router.get("/", (req, res) => {
    db.query("SELECT * FROM workexp ORDER BY startdate DESC", (error, result) => {

        //Vid fel skickas status 500 som felmeddelande.
        if (error) {

            console.log(error)
            return res.status(500).json({ message: "Failed to get data" });
        }

        //Om inget result finns.
        if (result.length === 0) {
            return res.status(404).json({ message: "No posts found" });
        }

        //Loppar igenom och ersätter tomma slutdatum med "Pågående anställning".
        result.forEach(row => {
            if (!row.enddate || row.enddate === "0000-00-00") {
                row.enddate = "Pågående anställning";
            }
        });


        res.json(result);
    });

});

//Hämtar enskild rad från tabellen
router.get("/:id", (req, res) => {
    //Hämtar id från url-fältet
    const id = req.params.id;
    db.query("SELECT * FROM workexp WHERE id = ?", [id], (error, result) => {

        //Vid fel skickas status 500 som felmeddelande.
        if (error) {
            console.log(error)
            return res.status(500).json({ message: "Failed to get data" });
        }

        //Om inget result finns
        if (result.length === 0) {
            return res.status(404).json({ message: "No posts found" });
        }

        //Loppar igenom och ersätter tomma slutdatum med "Pågående anställning".
        result.forEach(row => {
            if (!row.enddate || row.enddate === "0000-00-00") {
                row.enddate = "Pågående anställning";
            }
        });

        res.json(result);
    });
});


//Lägg till poster om arbetslivserfarenhet
router.post("/", (req, res) => {
    let { companyname, jobtitle, location, startdate, enddate, description } = req.body;


    //Om slutdatum saknas eller lämnas tomt
    if (enddate === "" || !enddate) {
        enddate = null;
    }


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


    //Kollar efter dubletter innan data läggs till
    db.query("SELECT * FROM workexp WHERE companyname = ? AND jobtitle = ? AND startdate = ?",
        [companyname, jobtitle, startdate], (error, result) => {

            if (error) {
                return res.status(500).json({ message: "Failed to get date" });
            }
            //Om data redan finns skickas ett statusmeddelaned 409 Conflict.
            if (result.length > 0) {
                return res.status(409).json({ message: "Post already exists" });

            }


            db.query(
                `INSERT INTO workexp(companyname, jobtitle, location, startdate, enddate, description) 
            VALUES(?,?,?,?,?,?)`,
                [companyname, jobtitle, location, startdate, enddate, description],

                (error, result) => {

                    if (error) {

                        //Vid fel skickas statusmeddelaned 500 Internal server error. 
                        console.error(error);
                        return res.status(500).json({ message: "Could not insert data into table" });
                    }

                    //Vid ok skickas statusmeddelande 201 Created.
                    res.status(201).json({ id: result.insertId, ...req.body });

                });
        });
});

//Uppdaterar inlagda uppgifter
router.put("/:id", (req, res) => {
    const id = req.params.id;
    let { companyname, jobtitle, location, startdate, enddate, description } = req.body;

    //Om slutdatum saknas eller lämnas tomt
    if (enddate === "" || !enddate) {
        enddate = null;
    }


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


    db.query("UPDATE workexp SET companyname = ?, jobtitle = ? , location = ? , startdate = ?, enddate = ?, description = ? WHERE id = ?",
        [companyname, jobtitle, location, startdate, enddate, description, id],
        (error, result) => {
            if (error) {

                //Vid fel skickas status 500 som felmeddelande.
                console.error(error)
                return res.status(500).json({ message: "Failed to update data" });
            }

            //Om inget resultat hittas
            if (result.affectedRows === 0) {
                return res.status(404).json({ message: "No post found" });
            }

            res.json(result);

        });
});


//Radera rader i tabellen
router.delete("/:id", (req, res) => {
    //Hämtar id från url-fältet
    const id = req.params.id;
    db.query("DELETE FROM workexp WHERE id = ?", [id],
        (error, result) => {
            //Vid fel skickas status 500 som felmeddelande.
            if (error) {
                return res.status(500).json({ message: "Failed to delete data" });
            }

            //Om inget result hittas
            if (result.affectedRows === 0) {
                return res.status(404).json({ message: "No posts found" });
            }


            res.json({ message: "Post deleted" });

        });
});


//Exportera route
module.exports = router;

