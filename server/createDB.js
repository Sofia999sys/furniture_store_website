const pool = require("./db")
const bcrypt = require("bcrypt")
async function initializeDatabase() {
    try {
        let connection = await pool.getConnection()
        const dbName = 'furniture_store_db'

        await connection.execute(`CREATE DATABASE IF NOT EXISTS ${dbName}`)
        await connection.changeUser({ database: dbName})
        
        //Creating tables
        const usersTable = `CREATE TABLE IF NOT EXISTS users(
                            user_id INT AUTO_INCREMENT PRIMARY KEY,
                            username VARCHAR(255) NOT NULL,
                            email VARCHAR(255) NOT NULL)`;
        const categoriesTable = `CREATE TABLE IF NOT EXISTS categories(
                                 category_id INT AUTO_INCREMENT PRIMARY KEY,
                                 name VARCHAR(255) NOT NULL,
                                 imagename VARCHAR(255) NOT NULL,
                                 imagepath VARCHAR(255) NOT NULL)`;
        const productsTable = `CREATE TABLE IF NOT EXISTS products(
                               product_id INT AUTO_INCREMENT PRIMARY KEY,
                               name VARCHAR(255) NOT NULL,
                               sku VARCHAR(100) UNIQUE NOT NULL,
                               description VARCHAR(255) NOT NULL,
                               price DECIMAL(10, 2) NOT NULL,
                               discountedPrice DECIMAL(10, 2) NULL,
                               discount_start_date DATE NULL DEFAULT NULL, 
                               discount_end_date DATE NULL DEFAULT NULL,
                               imagename VARCHAR(255) NOT NULL,
                               imagepath VARCHAR(255) NOT NULL,
                               category_id INT NOT NULL,
                               created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                               FOREIGN KEY (category_id) REFERENCES categories(category_id) ON DELETE CASCADE )`;
        const attributesTable = `CREATE TABLE IF NOT EXISTS attributes(
                                      id INT AUTO_INCREMENT PRIMARY KEY,
                                      name VARCHAR(255) NOT NULL UNIQUE)`;
        const categoryAttributes = `CREATE TABLE IF NOT EXISTS category_attributes(
                                        category_attribute_id INT AUTO_INCREMENT PRIMARY KEY,
                                        category_name VARCHAR(255) NOT NULL,
                                        attribute_name VARCHAR(255) NOT NULL,
                                        input_type VARCHAR(25) NOT NULL)`;
        const productsCharacteristicsTable = `CREATE TABLE IF NOT EXISTS product_characteristics(
                                                    product_id INT,
                                                    attribute_id INT,
                                                    value VARCHAR(255) NOT NULL,
                                                    FOREIGN KEY(attribute_id) REFERENCES category_attributes(category_attribute_id) ON DELETE CASCADE,
                                                    FOREIGN KEY(product_id) REFERENCES products(product_id) ON DELETE CASCADE)`;
        const productColorsTable = `CREATE TABLE IF NOT EXISTS product_colors(
                                   id INT AUTO_INCREMENT PRIMARY KEY,
                                   product_id INT NOT NULL,
                                   colorName VARCHAR(255) NOT NULL,
                                   color_filename VARCHAR(100) NOT NULL,
                                   covering VARCHAR(100) DEFAULT NULL,
                                   FOREIGN KEY(product_id) REFERENCES products(product_id) ON DELETE CASCADE)`
        const customersTable = `CREATE TABLE IF NOT EXISTS customers(
                                customer_id INT AUTO_INCREMENT PRIMARY KEY,
                                username VARCHAR(100) NOT NULL,
                                phone VARCHAR(25) NOT NULL,
                                email VARCHAR(100) DEFAULT NULL,
                                date_of_first_order DATETIME DEFAULT CURRENT_TIMESTAMP)`
        const applicationsTable = `CREATE TABLE IF NOT EXISTS applications(
                                   application_id INT AUTO_INCREMENT PRIMARY KEY,
                                   username VARCHAR(100) NOT NULL,
                                   phone VARCHAR(25) NOT NULL,
                                   status ENUM('new', 'in-progress', 'closed') DEFAULT 'new' NOT NULL,
                                   created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                                   closed_date DATETIME DEFAULT NULL)`;
        const ordersTable = `CREATE TABLE IF NOT EXISTS orders(
                              order_id INT AUTO_INCREMENT PRIMARY KEY,
                              product_id INT,
                              quantity INT NOT NULL,
                              customer_id INT,
                              order_date DATETIME DEFAULT CURRENT_TIMESTAMP,
                              price DECIMAL(10, 2) NOT NULL,
                              payment_method_id INT NOT NULL,
                              delivery_method_id INT NOT NULL,
                              sum DECIMAL(10, 2) NOT NULL,
                              status ENUM('in progress', 'pending', 'completed', 'delivered', 'cancelled') DEFAULT 'in progress',
                              payment ENUM('unpaid','paid'),
                              FOREIGN KEY (product_id) REFERENCES products(product_id),
                              FOREIGN KEY (customer_id) REFERENCES customers(customer_id))`;
        const purchasesTable = `CREATE TABLE IF NOT EXISTS purchases(
                              purchase_id INT AUTO_INCREMENT PRIMARY KEY,
                              product_id INT NOT NULL,
                              quantity INT NOT NULL,
                              customer_id INT NOT NULL,
                              SUM decimal(10, 2) NOT NULL,
                              date_of_purchase DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
                              FOREIGN KEY (product_id) REFERENCES products(product_id),
                              FOREIGN KEY (customer_id) REFERENCES customers(customer_id))`
        const deliveryMethodsTable = `CREATE TABLE IF NOT EXISTS delivery_methods(
                               delivery_method_id INT NOT NULL,
                               delivery_method_name VARCHAR(100) NOT NULL)`;
        const deliveryTable = `CREATE TABLE IF NOT EXISTS delivery (
                              id INT AUTO_INCREMENT PRIMARY KEY,
                              order_id INT NOT NULL,
                              address VARCHAR(255) NOT NULL,
                              delivery_price DECIMAL(10, 2),
                              delivery_date DATETIME NULL)`;
        const paymentMethodsTable = `CREATE TABLE IF NOT EXISTS payment_methods(
                                     payment_method_id INT NOT NULL,
                                     payment_method_name VARCHAR(100) NOT NULL)`
        const articlesTable = `CREATE TABLE IF NOT EXISTS articles(
                               article_id INT AUTO_INCREMENT PRIMARY KEY,
                               title VARCHAR(255) NOT NULL,
                               description VARCHAR(255) NOT NULL,
                               imagename VARCHAR(255) NOT NULL,
                               imagepath VARCHAR(255) NOT NULL,
                               created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)`;
        const articlesParagraphs = `CREATE TABLE IF NOT EXISTS articles_paragraphs(
                                article_id INT,
                                paragraph_count VARCHAR(30),
                                paragraph_value VARCHAR(1000),
                                FOREIGN KEY(article_id) REFERENCES articles(article_id) ON DELETE CASCADE)`;
        const articlesHeadings = `CREATE TABLE IF NOT EXISTS articles_headings(
                                article_id INT,
                                after INT,
                                heading_count INT,
                                heading_tag VARCHAR(10),
                                heading_value VARCHAR(255),
                                FOREIGN KEY(article_id) REFERENCES articles(article_id) ON DELETE CASCADE)`
        const contactInformationTable = `CREATE TABLE IF NOT EXISTS general_contact_information(
                                         id INT PRIMARY KEY,
                                         address VARCHAR(255) NOT NULL,
                                         phone VARCHAR(25) NOT NULL,
                                         email VARCHAR(255) NOT NULL
                                          )`;
        const scheduleTable = `CREATE TABLE IF NOT EXISTS schedule(
                               id INT AUTO_INCREMENT PRIMARY KEY,
                               day VARCHAR(255) NOT NULL,
                               opening_time TIME NOT NULL,
                               closing_time TIME NOT NULL)`
        const adminsTable = `CREATE TABLE IF NOT EXISTS admins(
                             admin_id INT AUTO_INCREMENT PRIMARY KEY,
                             login VARCHAR(255) NOT NULL,
                             password VARCHAR(255) NOT NULL)`;
        const superAdmin = `INSERT INTO admins(login, password) 
                            VALUES(?, ?)`;
        await connection.execute("SET GLOBAL event_scheduler = ON")
        await connection.execute(usersTable)
        await connection.execute(categoriesTable)
        await connection.execute(productsTable)
        await connection.execute(attributesTable)
        await connection.execute(categoryAttributes)
        await connection.execute(productsCharacteristicsTable)
        await connection.execute(productColorsTable)
        await connection.execute(customersTable)
        await connection.execute(deliveryMethodsTable)
        await connection.execute(deliveryTable)
        await connection.execute(paymentMethodsTable)
        await connection.execute(applicationsTable)
        await connection.execute(purchasesTable)
        await connection.execute(ordersTable)
        await connection.execute(articlesTable)
        await connection.execute(articlesParagraphs)
        await connection.execute(articlesHeadings)
        await connection.execute(contactInformationTable)
      //  await connection.execute(categoryAttributes)
        await connection.execute(scheduleTable)
        await connection.execute(adminsTable)
        const [rows] = await connection.query("SELECT * FROM admins")
        if(!rows.length) {
            const adminPassword = "user_root";
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(adminPassword, salt)
            await connection.execute(superAdmin, ['admin', hashedPassword])
        }
        connection.release()
    } catch (err) {
        console.error("Error creating database")
        throw err;
    }
}
initializeDatabase()
module.exports = initializeDatabase;