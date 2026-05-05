## Laboration 2.1 REST-API
I denna uppgift skapas ett REST API byggt med Express och MySQL. Genom CRUD (Create, Read, Update, Delete) ska arbetslivserfarenhet kunna läggas till, uppdateras och raderas via API:et. Det kommer sedan att integreras med en webbplats i laborationens andra del.

### Url till REST-API
https://backend-lab2-rest.onrender.com/

### Teknik
* Databas: MySQL
* Databasserver: Aiven
* NPM-paket: mysql, express, nodemon, dotenv, cors

## Kom igång
* Klona ner repot.
* Kör npm install för att installera beroenden.
* Skapa en .env-fil.
* Kör node install.js för att skapa databastabeller.
* Starta med npm run start.

## API
### Hämta alla lagrade objekt
`GET /workexp` 

### Hämta ett lagrat objekt
` GET /workexp/:id`

Exempel
` GET /workexp/1`

Statuskod vid svar:
* 200 OK: Om datan finns.
* 404 Not found om ingen data hittas.
* 500 Internal Server Error.


### Lägga till objekt
`POST /workexp`

Body (JSON)
```
{
    "companyname": "Allstar Developers",
    "jobtitle": "Junior developer",
    "location": "Älmhult",
    "startdate": "2025-01-31",
    "enddate": "",
    "description": "Webdevelopment"
}
```
Om enddate är tomt eller NULL visas "Pågående anställning" istället.

Statuskod vid svar:
* 201 Created: Om datan läggs till.
* 400 Bad Request: Om obligatoriska data saknas (companyname, jobtitle, location, startdate och description).
* 409 Conflict: Om datan som användare försöker lägga till redan finns inlagd.
* 500 Internal Server Error.

### Uppdatera objekt
`PUT /workexp/:id`

Body (JSON)
```
{
    "companyname": "Allstar Developers",
    "jobtitle": "Senior developer",
    "location": "Älmhult",
    "startdate": "2025-01-31",
    "enddate": "",
    "description": "Webdevelopment"
}
```
Statuskod vid svar:
* 200 OK: Om datan uppdaterades.
* 400 Bad Request: Om obligatoriska data saknas (companyname, jobtitle, location, startdate och description).
* 404 Not found om ingen data hittas.
* 500 Internal Server Error.

### Radera objekt
`DELETE /workexp/:id`

Tar bort raden i tabellen.

Exempel
` DELETE /workexp/1`

Statuskod vid svar:
* 200 OK: Om datan raderats.
* 404 Not found om ingen data hittas.
* 500 Internal Server Error.
