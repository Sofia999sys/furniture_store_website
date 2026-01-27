const express = require("express")
const router = express.Router()
const pool = require("../db")

router.get("/general", async(req, res) => {
    try {
        const [rows] = await pool.query("SELECT * FROM general_contact_information")
        return res.status(200).json(rows)
    } catch(err) {
        console.error(err)
        return res.status(500).json({ message: err.status})
    }
})
router.post("/general", async(req, res) => {
    const { address, phone, email } = req.body;
    const sql = "INSERT INTO general_contact_information(address, phone, email) VALUES(?,?,?)"
    try {
        const [rows] = await pool.query("SELECT EXISTS(SELECT 1 FROM general_contact_information) AS is_exists")
        if(rows[0].is_exists != 1) {
            console.log(rows)
            await pool.execute(sql, [address, phone, email])
            return res.status(200).json({ message: "Contact information was posted successfully"})
        } else {
            return res.status(409).json({ message: "already exists"})
        }
    } catch(err) {
        console.error(err);
        return res.status(500).json({ message: err.message})
    }
})
router.get("/schedule", async(req, res) => {
    try {
        const [rows] = await pool.query("SELECT * FROM schedule")
        return res.status(200).json(rows)
    } catch(err) {
        console.error(err)
        return res.status(500).json({ message: err.message})
    }
})
router.post("/schedule", async(req, res) => {
    const monday = req.body.monday;
    const monday_opening = monday.opening;
    const monday_closing = monday.closing;
    const tuesday = req.body.tuesday;
    const tuesday_opening = tuesday.opening;
    const tuesday_closing = tuesday.closing;
    const wednesday = req.body.wednesday;
    const wednesday_opening = wednesday.opening;
    const wednesday_closing = wednesday.closing;
    const thursday = req.body.thursday;
    const thursday_opening = thursday.opening;
    const thursday_closing = thursday.closing;
    const friday = req.body.friday;
    const friday_opening = friday.opening;
    const friday_closing = friday.closing;
    const saturday = req.body.saturday;
    const saturday_opening = saturday.opening;
    const saturday_closing = saturday.closing;
    const sunday = req.body.sunday;
    const sunday_opening = sunday.opening;
    const sunday_closing = sunday.closing;
    const insertSql = "INSERT INTO schedule(day, opening_time, closing_time) VALUES('пн',?, ? ), ('вт', ?,?),('ср', ?,?),('чт',?,?),('пт',?,?),('сб',?,?),('вс',?,?)"
    try {
        const [rows] = await pool.query("SELECT EXISTS(SELECT 1 FROM schedule) AS is_exists")
        if(rows[0].is_exists != 1) {
        await pool.execute(insertSql, [monday_opening, monday_closing, thursday_opening, tuesday_closing, wednesday_opening, wednesday_closing, thursday_opening, thursday_closing, friday_opening, friday_closing, saturday_opening, saturday_closing, sunday_opening, sunday_closing])
        return res.status(200).json({ message: "schedule was added successfully"})
        } else {
            return res.status(409).json({ message: "already exists"})
        }
    } catch(err) {
        console.error(err)
        return res.status(500).json({ message: err.message})
    }
    
})
router.put("/general/update", async(req, res) => {
    const { address, phone, email } = req.body;
    try {
        const [rows] = await pool.query("SELECT id FROM general_contact_information")
        const id = rows[0].id;
        const updateSql = "UPDATE general_contact_information SET address=?, phone=?, email=? WHERE id=?";
        await pool.execute(updateSql, [address, phone, email, id])
        const [result] = await pool.query("SELECT * FROM general_contact_information")
        return res.status(200).json({ message: "Contact information was updated successfully", result})

    } catch(err) {
        console.error(err)
        return res.status(500).json({ message: err.message})
    }
}),

module.exports = router