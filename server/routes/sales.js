const express = require("express")
const router = express.Router()
const pool = require("../db")

router.get("/total", async(req, res) => {
    try {
         const [rows] = await pool.query("SELECT SUM(SUM) AS total_sales FROM purchases")
        if(rows[0].total_sales != null) {
            return res.status(200).json(rows[0])
        } else {
            const rows = [{ total_sales: 0}]
            return res.status(200).json(rows[0])
        }
    
    } catch(err) {
        console.error(err)
        return res.status(500).json({ message: err.message})
    }
})
router.get("/statistics", async(req, res) => {
    try {
        await pool.query("SET lc_time_names = 'ru_Ru'")
        const [rows] = await pool.execute("SELECT DAYNAME(date_of_purchase) AS day, SUM(SUM) AS total_sales FROM purchases WHERE date_of_purchase >= CURDATE() - INTERVAL 7 DAY AND date_of_purchase < CURDATE() + INTERVAL 1 DAY GROUP BY day DESC")
        return res.status(200).json(rows)
    } catch(err) {
        console.error(err)
        return res.status(500).json({ message: err.message})
    }
})

module.exports = router