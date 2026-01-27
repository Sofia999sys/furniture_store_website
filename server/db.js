const mysql = require("mysql2/promise")
const pool = mysql.createPool({
    host: "localhost",
    port: 3306,
    user: "root",
    password: "",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 5
})

module.exports = pool;