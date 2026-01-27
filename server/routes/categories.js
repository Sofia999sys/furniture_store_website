const express = require("express")
const router = express.Router()
const upload = require("../config/multerConfig");
const pool = require("../db")

router.get("/", async(req, res) => {
    try {
        const [rows] = await pool.query("SELECT * FROM categories")
        return res.status(200).json(rows)
    } catch(err) {
        console.error(err);
        return res.status(500).json({ message: err.message})
    }
})
router.get("/attributes/search", async(req, res) => {
    const category_name = req.query.q;
    console.log(category_name)
    console.log(category_name)
    try {
        const [rows] = await pool.execute("SELECT category_attribute_id, attribute_name, input_type FROM category_attributes WHERE category_name=?", [category_name])
        console.log(rows)
        return res.status(200).json(rows)
    } catch(err) {
        console.error(err)
        return res.status(500).json({ message: err.message})
    }
})
router.post("/", upload.single('image'), async (req, res) => {
    const { category } = req.body;
    const imagename = req.file.filename;
    console.log(imagename)
    const imagepath = `/uploads/${imagename}`;
    console.log(category)
    const insertCategory = "INSERT INTO categories(name, imagename, imagepath) VALUES(?, ?, ?)";
    try {
        await pool.execute(insertCategory, [category, imagename, imagepath])
        const [rows] = await pool.query("SELECT LAST_INSERT_ID() AS id");
        const id = rows[0].id;
        const [result] = await pool.execute("SELECT * FROM categories WHERE category_id=?", [id])
        return res.status(200).json({ message: "Category added", result})
    } catch(err) {
        console.error(err)
        return res.status(500).json({ message : err.message})
    }
    
})
router.post("/attributes", async(req, res) => {
    const { categoryName, attribute, input_type } = req.body;
    const sql = "INSERT INTO category_attributes(category_name, attribute_name, input_type) VALUES(?,?,?)";
    try {
         await pool.execute(sql, [categoryName, attribute, input_type])
         return res.status(200).json({ message: "attribute was added"})
    } catch(err) {
        console.error(err)
        return res.status(500).json({ message: err.message})
    }
})
router.delete("/:id", async(req, res) => {
    const id = req.params.id
    try {
        const [rows] = await pool.query("SELECT category_id FROM categories WHERE category_id=?", [id])
        await pool.execute("DELETE FROM categories WHERE category_id=?", [id])
        return res.status(200).json({ message: "Category was deleted successfully", rows})
    } catch(err) {
        console.error(err)
        return res.status(500).json({ message: err.message})
    }
})
router.get("/id", async(req, res) => {
    const id = req.query.q;
    try {
        const [rows] = await pool.execute("SELECT name FROM categories WHERE category_id=?", [id])
        return res.status(200).json(rows[0].name)
    } catch(err) {
        console.error(err)
        return res.status(500).json({ message: err.message})
    }
})
module.exports = router;