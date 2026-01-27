const app = require("./app")
//const pool = require("./db")
const createDB = require("./createDB.js")
const PORT = 3000;
app.listen(PORT, console.log(`Server listening on http://localhost:${PORT}`))