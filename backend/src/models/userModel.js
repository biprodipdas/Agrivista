const pool = require("../config/db");

// Create User
const createUser = async ({
  name,
  email,
  password,
  role,
  phone,
  address, 
}) => {
  const query = `
    INSERT INTO users
    (
      name,
      email,
      password,
      role,
      phone,
      address 
    )
    VALUES ($1, $2, $3, $4, $5, $6) -- <-- 
    RETURNING *
  `;

  const values = [
    name,
    email,
    password,
    role,
    phone,
    address, 
  ];

  const result = await pool.query(query, values);
  return result.rows[0];
};

// Find User By Email
const findUserByEmail = async (email) => {
  const result = await pool.query(
    `
    SELECT *
    FROM users
    WHERE email = $1
    `,
    [email]
  );
  return result.rows[0];
};

// Find User By ID
const findUserById = async (id) => {
  const result = await pool.query(
    `
    SELECT
      id,
      name,
      email,
      role,
      phone,
      address -- <--
    FROM users
    WHERE id = $1
    `,
    [id]
  );
  return result.rows[0];
};

const updateUserProfile = async (id, { name, phone, address }) => {
  const result = await pool.query(
    `
    UPDATE users
    SET 
      name = COALESCE($1, name),
      phone = COALESCE($2, phone),
      address = COALESCE($3, address)
    WHERE id = $4
    RETURNING id, name, email, role, phone, address
    `,
    [name, phone, address, id]
  );
  return result.rows[0];
};

const findUserByResetToken = async (token) => {
  const result = await pool.query(
    `
    SELECT *
    FROM users
    WHERE reset_token = $1
      AND reset_token_expiry > NOW()
    `,
    [token]
  );
  return result.rows[0];
};

const saveResetToken = async (
  userId,
  token,
  expiry
) => {
  await pool.query(
    `
    UPDATE users
    SET reset_token = $1,
        reset_token_expiry = $2
    WHERE id = $3
    `,
    [token, expiry, userId]
  );
};

const updatePassword = async (
  userId,
  hashedPassword
) => {
  await pool.query(
    `
    UPDATE users
    SET password = $1,
        reset_token = NULL,
        reset_token_expiry = NULL
    WHERE id = $2
    `,
    [hashedPassword, userId]
  );
};

module.exports = {
  createUser,
  findUserByEmail,
  findUserById,
  updateUserProfile,
  findUserByResetToken,
  saveResetToken,
  updatePassword,
};

