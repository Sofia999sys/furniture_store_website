const express = require("express");
const router = express.Router()
const pool = require("../db")
const sessionMiddleware = require("../config/sessionConfig")
const bcrypt = require("bcrypt")

router.post("/login", async(req, res) => {
    const { login, password } = req.body;
    console.log(login)
    console.log(password)
    try {
        const [rows] = await pool.execute("SELECT * FROM admins WHERE login=?", [login])
        console.log(rows)
        
        if(rows) {
            const admin = rows[0]
            console.log(`admin is ${admin}`)
            console.log(admin)
            const passwordMatch = await bcrypt.compare(password, admin.password)
            if(passwordMatch) {
                return res.status(200).json({ message: "Admin logged in successfully" })
            } else {
                return res.status(401).json({ message: "Invalid authentication credentials"})
            }
        }
            
    } catch (err) {
       console.error(err)
       return res.status(500).json({ message: err.message})
    }
})

module.exports = router;