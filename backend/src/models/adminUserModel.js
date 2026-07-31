const pool = require('../config/db');

/*
=========================================
Get All Users
=========================================
*/
const getAllUsers = async (search = '', role = '') => {

  let query = `
    SELECT
      id,
      name,
      email,
      LOWER(role) AS role,
      COALESCE(is_active, TRUE) AS is_active,
      created_at
    FROM users
    WHERE 1=1
  `;

  const values = [];
  let count = 1;

  if (search) {
    query += ` AND (name ILIKE $${count} OR email ILIKE $${count})`;
    values.push(`%${search}%`);
    count++;
  }

  if (role) {
    query += ` AND LOWER(role) = $${count}`;
    values.push(role.toLowerCase());
    count++;
  }

  query += ` ORDER BY id DESC`;

  const result = await pool.query(query, values);

  return result.rows;
};

/*
=========================================
Get Single User
=========================================
*/
const getUserById = async (id) => {

  const result = await pool.query(
    `
    SELECT
      id,
      name,
      email,
      LOWER(role) AS role,
      phone,
      address,
      COALESCE(is_active, TRUE) AS is_active,
      created_at
    FROM users
    WHERE id = $1
    `,
    [id]
  );

  return result.rows[0];
};

/*
=========================================
Change User Status
=========================================
*/
const changeUserStatus = async (id, is_active) => {

  const result = await pool.query(
    `
    UPDATE users
    SET is_active = $1
    WHERE id = $2
    RETURNING
      id,
      name,
      email,
      LOWER(role) AS role,
      COALESCE(is_active, TRUE) AS is_active
    `,
    [is_active, id]
  );

  return result.rows[0];
};

/*
=========================================
Change User Role
=========================================
*/
const changeUserRole = async (id, role) => {

  const result = await pool.query(
    `
    UPDATE users
    SET role = $1
    WHERE id = $2
    RETURNING
      id,
      name,
      email,
      LOWER(role) AS role,
      COALESCE(is_active, TRUE) AS is_active
    `,
    [role.toLowerCase(), id]
  );

  return result.rows[0];
};

/*
=========================================
Delete User
=========================================
*/
const deleteUser = async (id) => {

  await pool.query(
    `
    DELETE FROM users
    WHERE id = $1
    `,
    [id]
  );

  return true;
};

module.exports = {
  getAllUsers,
  getUserById,
  changeUserStatus,
  changeUserRole,
  deleteUser,
};