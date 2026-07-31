const {
  getAllOrders,
  getOrderById,
  updateOrderStatus,
  updateOrderTracking,
  cancelOrder,
  refundOrder,
} = require('../models/adminOrderModel');

const fetchOrders = async (req, res) => {

  try {

    const {
      search = '',
      status = '',
    } = req.query;

    const orders = await getAllOrders(
      search,
      status
    );

    res.json({
      success: true,
      orders,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

const fetchOrderById = async (req, res) => {

  try {

    const order = await getOrderById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    res.json({
      success: true,
      order,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

const changeOrderStatus = async (req, res) => {

  try {

    const order = await updateOrderStatus(
      req.params.id,
      req.body.order_status
    );

    res.json({
      success: true,
      order,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

const changeTracking = async (req, res) => {

  try {

    const order = await updateOrderTracking(
      req.params.id,
      req.body.courier_name,
      req.body.tracking_number
    );

    res.json({
      success: true,
      order,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

const cancelOrderByAdmin = async (req, res) => {

  try {

    const order = await cancelOrder(req.params.id);

    res.json({
      success: true,
      order,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

const refundOrderByAdmin = async (req, res) => {

  try {

    const order = await refundOrder(req.params.id);

    res.json({
      success: true,
      order,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

module.exports = {
  fetchOrders,
  fetchOrderById,
  changeOrderStatus,
  changeTracking,
  cancelOrderByAdmin,
  refundOrderByAdmin,
};
