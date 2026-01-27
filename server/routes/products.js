const express = require("express")
const router = express.Router()
const pool = require("../db")
const upload = require("../config/multerConfig")

router.get("/", async(req, res) => {
    try {
        const [rows] = await pool.query("SELECT product_id, name, price, category_id, DATE_FORMAT(created_at, '%d.%m.%y') AS date FROM products ORDER BY created_at DESC")
        return res.status(200).json(rows)
    } catch(err) {
        console.error(err);
        return res.status(500).json({ message: err.message})
    }
})
router.get("/product/:id", async(req, res) => {
    const id = req.params.id;
    try {
        const [main] = await pool.query("SELECT *, DATE_FORMAT(discount_start_date, '%Y-%m-%d') AS discount_start_date, DATE_FORMAT(discount_end_date, '%Y-%m-%d') AS discount_end_date FROM products WHERE product_id=?", [id])
        const category_id = main[0].category_id
        const [characteristics] = await pool.query("SELECT product_characteristics.value, category_attributes.attribute_name FROM product_characteristics LEFT JOIN category_attributes ON product_characteristics.attribute_id = category_attributes.category_attribute_id WHERE product_characteristics.product_id = ? ", [id])
        return res.status(200).json({main, characteristics})

    } catch(err) {
        console.error(err)
        return res.status(500).json({ message: err.message })
    }
})
router.get("/category_id", async(req, res) => {
    const category_id = req.query.q;
    const currentPage = req.query.page;
    const limit = 16;
    const offset = (currentPage - 1) * limit;
    try{
        const [rows] = await pool.execute("SELECT * FROM products WHERE category_id = ? LIMIT 16 OFFSET ?", [category_id, offset]);
        const [result] = await pool.execute("SELECT COUNT(product_id) AS total FROM products WHERE category_id=?", [category_id])
        const totalPages = Math.ceil(result[0].total / limit)
        return res.status(200).json({rows: rows, totalPages: totalPages})
    } catch(err) {
        console.error(err)
        return res.status(500).json({ message: err.message})
    }
})
router.get("/search", async(req, res) => {
    const searchQuery = req.query.q;
    const sql = `SELECT p.* FROM products AS p JOIN categories AS c ON p.category_id = c.category_id WHERE c.name=? LIMIT 6`;
    try {
        const [rows] = await pool.query(sql, [searchQuery]);
        return res.status(200).json(rows)
    } catch(err) {
        console.error(err)
        return res.status(500).json({message: err.message})
    }
})
//filter
router.get("/price", async(req, res) => {
    const min_price = req.query.min_price;
    const max_price = req.query.max_price;
    const currentPage = req.query.page;
    const limit = 16;
    const offset = (currentPage - 1) * limit;
    const id = req.query.category_id
    console.log("category id")
    console.log(id)
    try {
        const sql = "SELECT * FROM products WHERE (price BETWEEN ? AND ? OR discountedPrice BETWEEN ? AND ?) AND category_id=? LIMIT 16 OFFSET ?";
        const [rows] = await pool.execute(sql, [min_price, max_price, min_price, max_price, id, offset])
        const [result] = await pool.execute("SELECT COUNT(product_id) AS total FROM  products WHERE category_id=? AND price BETWEEN ? AND ? OR discountedPrice BETWEEN ? AND ?", [id, min_price, max_price, min_price, max_price])
        const totalPages = Math.ceil(result[0].total / limit)
        return res.status(200).json({rows:rows, totalPages: totalPages})
    } catch(err) {
        console.error(err)
        return res.status(500).json({ message: err.message})
    }
})
router.get("/get_product_info", async(req, res) => {
    const sku = req.query.q;
    try {
        const [rows] = await pool.execute("SELECT * FROM products WHERE sku=?", [sku])
        return res.status(200).json(rows)
    } catch(err) {
        console.error(err)
        return res.status(500).json({ message: err.message})
    }
})
router.get("/sku", async(req, res) => {
    const sku = req.query.q;
    try {
        const [rows] = await pool.execute("SELECT EXISTS(SELECT 1 FROM products WHERE sku=?) AS is_exists", [sku])
        const is_exists = rows[0].is_exists;
        if(is_exists === 1) {
            const [rows] = await pool.execute("SELECT category_id FROM products WHERE sku=?", [sku])
            const category_id = rows[0].category_id;
            const [category] = await pool.execute("SELECT name FROM categories WHERE category_id=?", [category_id])
            const category_name = category[0].name;
            const [result] = await pool.execute("SELECT * FROM category_attributes WHERE category_name=?", [category_name])
            return res.status(200).json(result)
        }

    } catch(err) {
        console.error(err)
        return res.status(500).json({ message: err.message})
    }
})

router.post("/", upload.fields([{name: 'image', maxCount: 1}, {name:'file', maxCount: 1}]), async(req, res) => {
    const attributeNames= req.body.attribute_name
    const attributeIDs = req.body.category_attribute_id
    const inputTypes = req.body.input_type
    const value = req.body.attribute_value
    let characteristics = []
    if(Array.isArray(attributeNames)) {
        for(let i = 0; i < attributeNames.length; i++) {
            characteristics.push({ category_attribute_id: attributeIDs[i], attribute_name: attributeNames[i], input_type: inputTypes[i], value: value[i]})
        }
    }
    const { name, sku, description, price, discountedPrice, discount_start_date, discount_end_date, category } = req.body;
    const imagename = req.files['image'] ? req.files['image'][0].filename : null;
    const imagepath = `/uploads/${imagename}`;
    const files = req.files['file'] ? req.files['file'] : null;
    let connection = await pool.getConnection()
    try {
        await connection.beginTransaction()
        const [is_exists] = await connection.query("SELECT EXISTS (SELECT 1 FROM products WHERE sku=?) AS is_exists", [sku])
        if(is_exists[0].is_exists != 1) {
            const [rows] = await connection.query("SELECT category_id FROM categories WHERE name=?", [category]);
            const category_id = rows[0].category_id;
            const insertProductQuery = "INSERT INTO products(name, sku, description, price, discountedPrice, discount_start_date, discount_end_date, imagename, imagepath, category_id) VALUES(?,?,?,?,?,?,?,?,?,?)";
            await connection.execute(insertProductQuery, [name, sku, description, price, discountedPrice, discount_start_date, discount_end_date, imagename, imagepath, category_id])
            const id = await connection.query("SELECT LAST_INSERT_ID() AS id")
            const insertId = id[0][0].id
            const result = await connection.execute("SELECT product_id, name, price, category_id, DATE_FORMAT(created_at, '%d.%m.%Y') AS date FROM products WHERE product_id=?", [insertId])
            //Characteristics insert
            const insertProductCharacteristics = "INSERT INTO product_characteristics (product_id, attribute_id, value) VALUES(?,?,?)";
            for(const characteristic of characteristics) {
                if(characteristic.input_type !== "file" && characteristic.value != "") {
                await connection.execute(insertProductCharacteristics, [insertId, characteristic.category_attribute_id, characteristic.value])
                } else if(characteristic.input_type == "file" && files != null) {
                    for(const file of files) {
                        await connection.execute(insertProductCharacteristics,[insertId, characteristic.category_attribute_id, file.filename])
                    }
                }
            }
            await connection.commit()
            return res.status(200).json({ message: "product was created successfully", result})
        }
    } catch(err) {
        console.error(err)
        return res.status(500).json({ message: err.message})
    } finally {
        connection.release()
    }
})
router.post("/add/characteristics", async(req, res) => {
    const sku = req.body.sku;
    let attributeNames = [];
    let attributeIDs = [];
    let values = [];
    let characteristics = []
    req.body.inputs.map((attribute) => {
         attributeNames.push(attribute.attribute_name);
         attributeIDs.push(attribute.category_attribute_id);
         values.push(attribute.value)
    })
    if(Array.isArray(attributeIDs)) {
        for(let i = 0; i < attributeIDs.length; i++) {
            characteristics.push({ category_attribute_id: attributeIDs[i], attribute_name: attributeNames[i], value: values[i]})
        }
    } else {
        characteristics.push({ category_attribute_id: attributeIDs, attribute_name: attributeNames, value: values})
    }
    const insertCharacteristics = "INSERT INTO product_characteristics (product_id, attribute_id, value) VALUES(?,?,?)"
    try {
        const [rows] = await pool.execute("SELECT product_id FROM products WHERE sku=?", [sku])
        const product_id = rows[0].product_id
        for(const characteristic of characteristics) {
            console.log(characteristic)
            if(characteristic.value != '') {
                await pool.execute(insertCharacteristics, [product_id, characteristic.category_attribute_id, characteristic.value])
            }

        }
    } catch(err) {
        console.error(err)
        return res.status(500).json({ message: err.message})
    }
})

router.post("/add/multipart", upload.single("file"), async(req, res) => {
    const filename = req.file.filename;
    const filepath = `/uploads/${filename}`
    const sku = req.body.sku
    const attributeNames= req.body.attribute_name
    const attributeIDs = req.body.category_attribute_id
    const inputTypes = req.body.input_type
    const values = req.body.attribute_value

    let characteristics = [];
    if(Array.isArray(attributeIDs)) {
        for(let i = 0; i < attributeIDs.length; i++) {
            characteristics.push({category_attribute_id: attributeIDs[i], attribute_name: attributeNames[i], input_type: inputTypes[i], value: values[i]})
        }
    } else {
        characteristics.push({category_attribute_id: attributeIDs, attribute_name: attributeNames, input_type:inputTypes, value: values })
    }
    try {
        const [rows] = await pool.execute("SELECT product_id FROM products WHERE sku=?", [sku])
        const product_id = rows[0].product_id
        const insertSql = "INSERT INTO product_characteristics (product_id, attribute_id, value) VALUES(?,?,?)";
        for(const characteristic of characteristics) {
            if(characteristic.input_type != "file" && characteristic.value != "") {
                await pool.execute(insertSql, [product_id, characteristic.category_attribute_id, characteristic.value])
            } else if(characteristic.input_type == "file" && filename != "") {
                await pool.execute(insertSql, [product_id, characteristic.category_attribute_id, filename])
            }
        }
        return res.status(200).json({essage: "added successfully"})
        
    } catch(err) {
        console.error(err)
        return res.status(500).json({ message: err.message})
    }
})
router.post("/colors", upload.single("color-file"), async(req, res) => {
    const filename = req.file.filename;
    const sku = req.body.sku;
    const colorName = req.body.colorName;
    const coveringName = req.body.coveringName;
    try {
        const [rows] = await pool.execute("SELECT product_id FROM products WHERE sku=?", [sku]);
        const product_id = rows[0].product_id;
        const insertSql = "INSERT INTO product_colors(product_id, colorName, color_filename, covering) VALUES(?,?,?,?)"
        await pool.execute(insertSql, [product_id, colorName, filename, coveringName]);
        return res.status(200).json({ message : "Product color was added successfully"})
        
    } catch(err) {
        console.error(err)
        return res.status(500).json({ message: err.message})
    }
})
router.get("/colors/:id", async(req, res) => {
    const {id} = req.params
    try {
        const [rows] = await pool.execute("SELECT * FROM product_colors WHERE product_id=?", [id])
        return res.status(200).json(rows)
    } catch(err) {
        console.error(err)
        return res.status(500).json({ message: err.message})
    }
})
router.delete("/:id", async(req, res) => {
    const id = req.params.id;
    try{
        const [rows] = await pool.execute("SELECT product_id FROM products WHERE product_id=?", [id])
        await pool.execute("DELETE FROM products WHERE product_id=?", [id])
        return res.status(200).json({ message: "Deleted successfully", rows})
    } catch(err) {
        console.error(err)
        return res.status(500).json({ message: err.message})
    }
})
router.put("/update/:id", async(req, res) => {
    const id = req.params.id;
    const { price, description, discountedPrice, discount_start_date, discount_end_date } = req.body;
    try {
        await pool.execute("UPDATE products SET price=?, description=?, discountedPrice=?, discount_start_date=?, discount_end_date=? wHERE product_id=?", [price, description, discountedPrice, discount_start_date, discount_end_date, id])
        const [rows] = await pool.execute("SELECT *, DATE_FORMAT(created_at, '%d.%m.%Y') AS date FROM products WHERE product_id=?", [id])
        return res.status(200).json(rows)
    } catch(err) {
        console.error(err)
        return res.status(500).json({ message: err.message})
    }
})

module.exports = router