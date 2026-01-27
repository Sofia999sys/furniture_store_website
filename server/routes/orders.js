const express = require("express");
const router = express.Router()
const pool = require("../db")

router.post("/", async(req, res) => {
    const { address, product_id, username, phone, email, price, quantity, delivery_method_id, payment_method_id, sum, payment } = req.body
    let connection = await pool.getConnection()
    try {
        await connection.beginTransaction()
        if(delivery_method_id === "1") {
            const [coincidence] = await connection.execute("SELECT EXISTS(SELECT 1 FROM customers WHERE customers.username=? AND customers.phone=?) AS is_exists", [username, phone])
            const is_exists = coincidence[0].is_exists
            if(is_exists != 1) {
            await connection.execute("INSERT INTO customers(username, phone, email) VALUES(?,?,?)", [username, phone, email])
            const [rows] = await connection.query("SELECT LAST_INSERT_ID() AS id")
            const customer_id = rows[0].id
            await connection.execute("INSERT INTO orders(product_id, quantity, customer_id, price, payment_method_id, delivery_method_id, sum, payment) VALUES(?,?,?,?,?,?,?,?)", [product_id, quantity, customer_id, price, payment_method_id, delivery_method_id, sum, payment]);
            if(payment == "paid") {
                await connection.execute("INSERT INTO purchases(product_id, quantity, customer_id, SUM) VALUES(?,?,?,?)", [product_id, quantity, customer_id, sum])
            }
            } else if(is_exists == 1) {
                const [id] = await connection.execute("SELECT customer_id FROM customers WHERE username=? AND phone =?", [username, phone])
                const customer_id = id[0].customer_id
                await connection.execute("INSERT INTO orders(product_id, quantity, customer_id, price, payment_method_id, delivery_method_id, sum, payment) VALUES(?,?,?,?,?,?,?,?)", [product_id, quantity, customer_id, price, payment_method_id, delivery_method_id, sum, payment])
                if(payment == "paid") {
                    await connection.execute("INSERT INTO purchases(product_id, quantity, customer_id, SUM) VALUES(?,?,?,?)", [product_id, quantity, customer_id, sum])
                }
            }
        } else if(delivery_method_id === "2") {
            const [coincidence] = await connection.execute("SELECT EXISTS(SELECT 1 FROM customers WHERE customers.username=? AND customers.phone=?) AS is_exists", [username, phone])
            const is_exists = coincidence[0].is_exists
            if(is_exists != 1) {
            await connection.execute("INSERT INTO customers(username, phone, email) VALUES(?,?,?)", [username, phone, email])
            const [rows] = await connection.query("SELECT LAST_INSERT_ID() AS id")
            const customer_id = rows[0].id
            await connection.execute("INSERT INTO orders(product_id, quantity, customer_id, price, payment_method_id, delivery_method_id, sum, payment) VALUES(?,?,?,?,?,?,?,?)", [product_id, quantity, customer_id, price, payment_method_id, delivery_method_id, sum, payment]);
            const [order_id] = await connection.execute("SELECT LAST_INSERT_ID() AS order_id")
            const orderId = order_id[0].order_id;         
            if(payment == "paid") {
                await connection.execute("INSERT INTO purchases(product_id, quantity, customer_id, SUM) VALUES(?,?,?,?)", [product_id, quantity, customer_id, sum])
            }
            await connection.execute("INSERT INTO delivery(order_id, address) VALUES(?,?)", [orderId, address])
            } else if(is_exists == 1) {
                const [id] = await connection.execute("SELECT customer_id FROM customers WHERE username=? AND phone =?", [username, phone])
                const customer_id = id[0].customer_id
                await connection.execute("INSERT INTO orders(product_id, quantity, customer_id, price, payment_method_id, delivery_method_id, sum, payment) VALUES(?,?,?,?,?,?,?,?)", [product_id, quantity, customer_id, price, payment_method_id, delivery_method_id, sum, payment])
                const [order_id] = await connection.execute("SELECT LAST_INSERT_ID() AS order_id")
                const orderId = order_id[0].order_id
                if(payment == "paid") {
                    await connection.execute("INSERT INTO purchases(product_id, quantity, customer_id, SUM) VALUES(?,?,?,?)", [product_id, quantity, customer_id, sum])
                }
                await connection.execute("INSERT INTO delivery(order_id, address) VALUES(?,?)", [orderId, address])
            }
        }
        await connection.commit()
        return res.status(200).json({ message: "Success"})
    } catch(err) {
        console.error(err)
        return res.status(500).json({ message: err.message})
    } finally {
        connection.release()
    }
})
router.get("/full_info", async(req, res) => {
    try {
        const [rows] = await pool.execute("SELECT orders.*, DATE_FORMAT(order_date, '%d.%m.%y') AS order_date, customers.username, products.name FROM  orders LEFT JOIN customers ON customers.customer_id=orders.customer_id LEFT JOIN products ON products.product_id = orders.product_id")
        return res.status(200).json(rows)
    } catch(err) {
        console.error(err)
        return res.status(500).json({message: err.message})
    }

})
router.get("/total", async(req, res) => {
    try {
        const [rows] = await pool.query("SELECT COUNT(*) AS total_orders FROM orders")
        console.log(rows)
        return res.status(200).json(rows[0])
    } catch(err) {
        console.error(err)
        return res.status(500).json({ message : err.message})
    }
})
router.get("/last_week/total", async(req, res) => {
    try {
        const [rows] = await pool.execute("SELECT COUNT(*) AS total_orders_for_last_week FROM orders WHERE order_date >= CURDATE() - INTERVAL 7 DAY")
        return res.status(200).json(rows)
    } catch(err) {
        console.error(err)
        return res.status(500).json({message: err.message})
    }
})
router.get("/completed/count", async(req, res) => {
    try {
        const [rows] = await pool.execute("SELECT COUNT(*) AS completed_orders_for_last_week FROM orders WHERE order_date >= CURDATE() - INTERVAL 7 DAY AND status = 'completed'")
        return res.status(200).json(rows)
    } catch(err) {
        console.error(err)
        return res.status(500).json({message: err.message})
    }
})
router.get("/delivery_method", async(req, res) => {
    const delivery_method_id = req.query.q;
    try {
        const [rows] = await pool.execute("SELECT delivery_method_name FROM delivery_methods WHERE delivery_method_id=?", [delivery_method_id])
        return res.status(200).json(rows[0].delivery_method_name)
    } catch(err) {
        console.error(err)
        return res.status(500).json({ message: err.message})
    }
})

router.get("/payment_method", async(req, res) => {
    const payment_method_id = req.query.q;
    try {
        const [rows] = await pool.execute("SELECT payment_method_name FROM payment_methods WHERE payment_method_id=?", [payment_method_id])
        return res.status(200).json(rows[0].payment_method_name)
    } catch(err) {
        console.error(err)
        return res.status(500).json({ message: err.message})
    }
})
router.get("/statistics", async(req, res) => {
    try {
        await pool.query("SET lc_time_names = 'ru_Ru'")
        const [rows] = await pool.execute("WITH RECURSIVE DateRange (dt) AS (SELECT DATE_SUB(CURDATE(), INTERVAL 7 DAY) UNION ALL SELECT dt + INTERVAL 1 DAY FROM DateRange WHERE dt < CURDATE()) SELECT DAYNAME(d.dt) AS order_day, COUNT(o.order_id) AS order_count FROM DateRange d LEFT JOIN orders o ON DATE(o.order_date) = d.dt GROUP BY order_day ORDER BY d.dt")
        return res.status(200).json(rows)
    } catch(err) {
        console.error(err)
        return res.status(500).json({ message: err.message})
    }
})
router.get("/ondemand", async(req, res) => {
    try {
        const [rows] = await pool.execute("SELECT products.imagename, products.name, products.price, COUNT(*) AS order_count FROM products JOIN orders ON products.product_id=orders.product_id GROUP BY name ORDER BY order_count DESC LIMIT 5 ")
        return res.status(200).json(rows)
    } catch(err) {
        console.error(err)
        return res.status(500).json({ message: err.message})
    }
})
router.put("/status", async(req, res) => {
    const {orderId, status } = req.body;
    try {
        await pool.execute("UPDATE orders SET status=? WHERE order_id=?", [status, orderId]);
        return res.status(200).json({ message: "updated"})
    } catch(err) {
        console.error(err)
        return res.status(500).json({message: err.message})
    }
})
router.put("/delivery/price", async(req, res) => {
    const { orderId, deliveryCost } = req.body;
    try {
        await pool.execute("UPDATE delivery SET delivery_price=? WHERE order_id=?", [deliveryCost, orderId])
        return res.status(200).json({ message: "updated"})
    } catch(err) {
        console.error(err)
        return res.status(500).json({ message: err.message})
    }
})
router.put("/delivery/time", async(req, res) => {
    const { orderId, deliveryTime } = req.body;
    try {
        await pool.execute("UPDATE delivery SET delivery_date=? WHERE order_id=?", [deliveryTime, orderId])
        return res.status(200).json({ message: "updated"})
    } catch(err) {
        console.error(err)
        return res.status(500).json({ message: err.message})
    }
})

router.put("/payment_status/:orderId", async(req, res) => {
    const { orderId } = req.params;
    try {
        await pool.execute("UPDATE orders SET payment=? WHERE order_id=?", ["paid", orderId])
        const [rows] = await pool.execute("SELECT product_id, quantity, customer_id, sum FROM orders")
        const product_id = rows[0].product_id;
        const quantity = rows[0].quantity;
        const customer_id = rows[0].customer_id;
        const sum = rows[0].sum;
        await pool.execute("INSERT INTO purchases(product_id, quantity, customer_id, SUM) VALUES(?,?,?,?)", [product_id, quantity, customer_id, sum])
        return res.status(200).json({ message: "updated"})
    } catch(err) {
        console.error(err)
        return res.status(500).json({ message: err.message})
    }
})
router.get("/delivery/:orderId", async(req, res) => {
    const {orderId} = req.params;
    try {
        const [rows] = await pool.execute("SELECT *, DATE_FORMAT(delivery_date, '%d.%m.%y %H%i') AS delivery_date FROM delivery WHERE order_id=?", [orderId])
        return res.status(200).json(rows[0])
    } catch(err) {
        console.error(err)
        return res.status(500).json({ message: err.message})
    }
})

module.exports = router;