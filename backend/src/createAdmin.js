require("dotenv").config();

const bcrypt = require("bcryptjs");

const pool = require("./config/db");

async function createAdmin() {

  const hashedPassword =
  await bcrypt.hash(
    "Admin@123",
    10
  );

  await pool.query(
    `
    INSERT INTO users
    (
      name,
      email,
      password,
      role
    )
    VALUES
    (
      $1,$2,$3,$4
    )
    `,
    [
      "Admin",
      "admin@agrivista.com",
      hashedPassword,
      "admin"
    ]
  );

  console.log("Admin Created");
}

createAdmin();