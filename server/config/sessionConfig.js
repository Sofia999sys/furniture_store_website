
const session = require("express-session");
const sessionMiddleware = session({
    secret: "random_string",
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 86400000,
        httpOnly: true
    }
})

module.exports = sessionMiddleware;