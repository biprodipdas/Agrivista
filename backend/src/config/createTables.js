const path = require("path");

require("dotenv").config({ path: path.resolve(__dirname, "../../.env") });

const pool = require("./db");

const createTables = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password TEXT NOT NULL,
        role VARCHAR(20) NOT NULL,
        phone VARCHAR(20),
        is_verified BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS contracts (
        id SERIAL PRIMARY KEY,
        farmer_id INTEGER NOT NULL,
        buyer_id INTEGER NOT NULL,
        product_id INTEGER NOT NULL,
        quantity INTEGER NOT NULL,
        agreed_price NUMERIC(12,2) NOT NULL,
        token_amount NUMERIC(12,2) NOT NULL,
        status VARCHAR(40) NOT NULL DEFAULT 'pending',
        start_date DATE DEFAULT CURRENT_DATE,
        expected_harvest_date DATE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (farmer_id) REFERENCES users(id),
        FOREIGN KEY (buyer_id) REFERENCES users(id)
      );
    `);

    console.log("Users and Contracts tables created successfully!");
    process.exit(0); 
  } catch (error) {
    console.error("Table Creation Error:", error.message);
    process.exit(1);
  }
};

createTables();