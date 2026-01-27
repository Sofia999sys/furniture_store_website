const express = require("express")
const router = express.Router()
const pool = require("../db")

router.post("/", async(req, res) => {
    const { name, phone } = req.body;
    try {
        const sql = "INSERT INTO applications(username, phone) VALUES(?,?)"
        await pool.execute(sql, [name, phone]);
        const id = await pool.execute("SELECT LAST_INSERT_ID() AS id")
        const application_id = id[0][0].id
        console.log(id[0][0].id)
        const [rows] = await pool.execute("SELECT application_id, username, phone, status, DATE_FORMAT(created_at, '%d.%m.%y %H:%i') AS date FROM applications WHERE application_id=?", [application_id]);
        return res.status(200).json(rows)
    } catch(err) {
        console.error(err)
        return res.status(500).json({ message: err.message})
    }
})
router.get("/", async(req, res) => {
    try {
        const [rows] = await pool.query("SELECT application_id, username, phone, status, DATE_FORMAT(created_at, '%d.%m.%y %H:%i' ) AS date FROM applications");
        return res.status(200).json(rows)
    } catch(err) {
        console.error(err)
        return res.status(500).json({ message: err.message})
    }
})
router.put("/close/:id", async(req, res) => {
    const {id} = req.params;
    try {
        const updateSql = "UPDATE applications SET status='closed', closed_date = NOW() WHERE application_id=?";
        await pool.execute(updateSql, [id])
        const [rows] = await pool.execute("SELECT application_id, username, phone, status, DATE_FORMAT(created_at, '%d.%m.%y %H%i' ) AS date FROM applications WHERE application_id=?", [id])
        return res.status(200).json({message: "Application closed.Record will be deleted in 5 days", rows})
    } catch(err) {
        console.error(err);
        return res.status(500).json({ message: err.message})
    }
})
router.get("/total", async(req, res) => {
    try {
        const [rows] = await pool.query("SELECT COUNT(*) AS total_applications FROM applications")
        return res.status(200).json(rows[0])
    } catch(err) {
        console.error(err)
        return res.status(500).json({ message: err.message})
    }
})

module.exports = router;