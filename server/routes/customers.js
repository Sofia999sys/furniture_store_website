const express = require("express")
const router = express.Router()
const pool = require("../db")

router.get("/", async(req, res) => {
    const currentPage = req.query.page
    console.log(currentPage)
    const limit = req.query.limit
    const offset = (currentPage - 1) * limit
    console.log("limit", limit)
    try {
        const [rows] = await pool.execute("SELECT customers.customer_id, customers.username, customers.phone, orders.order_id, COUNT(orders.order_id) AS orders_count, SUM(orders.sum) AS total_purchases_sum FROM customers LEFT JOIN Orders ON customers.customer_id = orders.customer_id GROUP BY customers.username, customers.phone LIMIT 15 OFFSET ? ", [offset])
        console.log(rows)
        const [result] = await pool.execute("SELECT COUNT(customer_id) AS total FROM customers")
        const totalPages = Math.ceil(result[0].total / limit)
        return res.status(200).json({rows:rows, totalCustomers: result[0].total, totalPages: totalPages})
    } catch(err) {
        console.error(err)
        return res.status(500).json({ message: err.message})
    }
})
router.get("/new", async(req, res) => {
    try {
        const [rows] = await pool.execute("SELECT COUNT(customer_id) AS new_customers FROM customers WHERE date_of_first_order >= CURDATE() - INTERVAL 7 DAY")
        return res.status(200).json(rows)
    } catch(err) {
        console.error(err)
        return res.status(500).json({ message: err.message})
    }
})
router.get("/customer_data/:id", async(req, res) => {
    const id = req.params.id
    try {
        const [rows] = await pool.execute("SELECT * FROM customers WHERE customer_id=?", [id])
        return res.status(200).json(rows[0])
    } catch(err) {
        console.error(err)
        return res.status(500).json({message: err.message})
    }
})

module.exports = router;