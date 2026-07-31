const {
  getAllUsers,
  getUserById,
  changeUserStatus,
  changeUserRole,
  deleteUser,
} = require('../models/adminUserModel');

/*
=========================================
All Users
=========================================
*/
const fetchUsers = async (req, res) => {

  try {

    const { search = '', role = '' } = req.query;

    const users = await getAllUsers(search, role);

    res.json({
      success: true,
      users,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

/*
=========================================
Single User
=========================================
*/
const fetchUserById = async (req, res) => {

  try {

    const user = await getUserById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    res.json({
      success: true,
      user,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

/*
=========================================
Update Status
=========================================
*/
const updateUserStatus = async (req, res) => {

  try {

    const user = await changeUserStatus(
      req.params.id,
      req.body.is_active
    );

    res.json({
      success: true,
      user,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

/*
=========================================
Update Role
=========================================
*/
const updateUserRole = async (req, res) => {

  try {

    const user = await changeUserRole(
      req.params.id,
      req.body.role
    );

    res.json({
      success: true,
      user,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

/*
=========================================
Delete User
=========================================
*/
const removeUser = async (req, res) => {

  try {

    await deleteUser(req.params.id);

    res.json({
      success: true,
      message: 'User deleted',
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

module.exports = {
  fetchUsers,
  fetchUserById,
  updateUserStatus,
  updateUserRole,
  removeUser,
};