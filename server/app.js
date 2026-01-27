const express = require("express");
const app = express();
const cors = require("cors");
const session = require("express-session");
const MySQLStore = require("express-mysql-session")(session)
const bcrypt = require("bcrypt");
const multer = require("multer");
const path = require("node:path");
const fs = require("node:fs");
const categoriesRoutes = require("./routes/categories.js")
const adminRoutes = require("./routes/admin.js")
const productsRoutes = require("./routes/products.js")
const applicationsRoutes = require("./routes/applications.js")
const ordersRoutes= require("./routes/orders.js");
const articlesRoutes = require("./routes/articles.js")
const contactRoutes = require("./routes/contact.js")
const salesRoutes = require("./routes/sales.js")
const customersRoutes = require("./routes/customers.js")
const pool = require("./db")
app.use(express.static("public"))
const sessionMiddleware = require("./config/sessionConfig.js")


app.use(cors({
    credentials: true
}))
app.use(express.urlencoded({extended: true}))
app.use(express.json())
const options = {
        host: "localhost",
        user: "root",
        password: "",
        database: "furniture_store_db",
        expiration: 86400000,
        createDatabaseTable: true,
        clearExpired: true,
        checkExpirationInterval: 900000,
    }
const sessionStore = new MySQLStore(options)
app.use(sessionMiddleware)

//routes
app.use("/api/admin", adminRoutes)
app.use("/api/categories", categoriesRoutes)
app.use("/api/products", productsRoutes)
app.use("/api/orders", ordersRoutes)
app.use("/api/articles", articlesRoutes)
app.use("/api/contacts", contactRoutes)
app.use("/api/applications", applicationsRoutes)
app.use("/api/sales", salesRoutes)
app.use("/api/customers", customersRoutes)

module.exports = app;