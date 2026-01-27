const express = require("express");
const router = express.Router();
const upload = require("../config/multerConfig");
const pool = require("../db")

router.get("/", async(req, res) => {
    try {
    await pool.query("SET lc_time_names = 'ru_RU'")
    const [rows] = await pool.query("SELECT article_id, title, description, imagename, DATE_FORMAT(created_at, '%d %M %Y') AS date FROM articles ORDER BY created_at DESC")
    console.log(rows)
    return res.status(200).json(rows)
    } catch(err) {
        console.error(err)
        return res.status(500).json({message: err.message})
    }
})
router.post("/", upload.single('image'), async(req, res) => {
    let paragraphNames = req.body.paragraph_count;
    let paragraphValues = req.body.value;
    
    const { title, description } = req.body;
    const imagename = req.file.filename;
    const imagepath = `/uploads/${imagename}`;
    let paragraphs = [];
    if(Array.isArray(paragraphNames)) {
    for(let i = 0; i < paragraphNames.length; i++) {
        paragraphs.push({paragraph_name: paragraphNames[i], paragraph_value: paragraphValues[i]})
    }
    } else {
        paragraphs.push({paragraph_name: paragraphNames, paragraph_value: paragraphValues})
    }
    const insertQuery = "INSERT INTO articles(title, description, imagename, imagepath) VALUES(?,?,?,?)"
    let connection = await pool.getConnection()
    try {
        await connection.beginTransaction()
        await connection.execute(insertQuery, [title, description, imagename, imagepath])
        const [rows] = await connection.query("SELECT LAST_INSERT_ID() AS id")
        const id = rows[0].id;
        const [result] = await connection.execute("SELECT * FROM articles WHERE article_id=? ORDER BY created_at DESC", [id])
        const addParagraphs = "INSERT INTO articles_paragraphs(article_id, paragraph_count, paragraph_value) VALUES(?,?,?)"
    
        for(const paragraph of paragraphs) {
            await connection.execute(addParagraphs, [id, paragraph.paragraph_name, paragraph.paragraph_value])
        }
        await connection.commit()
        return res.status(200).json({ message: "Article was posted successfully", result})
    } catch(err) {
        console.error(err);
        return res.status(500).json({message: err.message})
    } finally {
        connection.release()
    }
})
router.get("/full/:id", async(req, res) => {
    const {id} = req.params;
    
    try {
        const [main_content] = await pool.execute("SELECT * FROM articles WHERE article_id = ?", [id])
        const [paragraphs] = await pool.execute("SELECT * FROM articles_paragraphs WHERE article_id =?", [id])
        return res.status(200).json({main_content, paragraphs})
    } catch(err) {
        console.error(err)
        return res.status(500).json({ message: err.message})
    }
})



module.exports = router