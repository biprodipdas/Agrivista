const {
  createOrder,
  getFarmerOrders,
  getFarmerMarketplaceOrders,
  updateOrderStatus,
  getBuyerOrders,
  getBuyerStats,
  getConsumerOrders,
  updateMarketplaceOrderStatus,
   getConsumerOrderById,
   getConsumerDashboardStats,
   getConsumerRecentOrders,
   updateMarketplaceTracking
} = require("../models/orderModel");

const {
  getProductById,
   reduceProductStock,
} = require("../models/productModel");

const {
  wishlistCount,
} = require("../models/wishlistModel");

const {
  cartCount,
} = require("../models/cartModel");

const razorpay = require("../config/razorpay");

const {
  createPayment,
} = require("../models/paymentModel");

const placeOrder =
  async (
    req,
    res
  ) => {
    

    try {

      const {
        farmer_id,
        product_id,
        quantity,
        total_price,
      } = req.body;

      const product =
  await getProductById(
    product_id
  );

if (!product) {

  return res.status(404).json({
    success: false,
    message:
      "Product Not Found",
  });

}

if (
  Number(quantity) >
  Number(product.stock)
) {

  return res.status(400).json({
    success: false,
    message:
      "Insufficient Stock",
  });

}

      const order =
        await createOrder({
          buyer_id:
            req.user.id,

          farmer_id,
          product_id,
          quantity,
          total_price,
        });
        await reduceProductStock(
             product_id,
             quantity
        );

      res.status(201).json({
        success: true,
        message:
          "Order Placed Successfully",
        order,
      });

    } catch (error) {

      res.status(500).json({
        success: false,
        message:
          error.message,
      });

    }
  };

  const fetchFarmerOrders =
  async (
    req,
    res
  ) => {

    try {

      const orders =
        await getFarmerOrders(
          req.user.id
        );

      res.status(200).json({
        success: true,
        count: orders.length,
        orders,
      });

    } catch (error) {

      res.status(500).json({
        success: false,
        message:
          error.message,
      });

    }
  };

  const changeOrderStatus =
  async (
    req,
    res
  ) => {

    try {

      const order =
        await updateOrderStatus(
          req.params.id,
          req.body.status
        );

      res.status(200).json({
        success: true,
        message:
          "Order Status Updated",
        order,
      });

    } catch (error) {

      res.status(500).json({
        success: false,
        message:
          error.message,
      });

    }
};

const fetchBuyerOrders =
async (
req,
res
) => {

try {

  const orders =
    await getBuyerOrders(
      req.user.id
    );

  res.status(200).json({
    success: true,
    count: orders.length,
    orders,
  });

} catch (error) {

  res.status(500).json({
    success: false,
    message:
      error.message,
  });

}


};

const fetchBuyerStats =
async (
req,
res
) => {


try {

  const stats =
    await getBuyerStats(
      req.user.id
    );

  res.status(200).json({
    success: true,
    stats,
  });

} catch (error) {

  res.status(500).json({
    success: false,
    message:
      error.message,
  });

}


};

/*
=========================================
Consumer Marketplace Payment
=========================================
*/

const createMarketplaceOrder = async (req, res) => {

  try {

    let items = req.body.items;

    if (!items || !Array.isArray(items)) {
      const {
        farmer_id,
        product_id,
        quantity,
        total_price,
      } = req.body;

      items = [
        {
          farmer_id,
          product_id,
          quantity,
          total_price,
        },
      ];
    }

    if (!items || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No marketplace items provided.",
      });
    }

    let totalAmount = 0;
    const validatedItems = [];

    for (const item of items) {
      const {
        farmer_id,
        product_id,
        quantity,
        total_price,
      } = item;

      if (
        !farmer_id ||
        !product_id ||
        !quantity ||
        !total_price
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid marketplace item payload.",
        });
      }

      const product = await getProductById(product_id);

      if (!product) {
        return res.status(404).json({
          success: false,
          message: "Product not found.",
        });
      }

      if (Number(quantity) > Number(product.stock)) {
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for ${product.name}.`,
        });
      }

      totalAmount += Number(total_price);
      validatedItems.push({
        farmer_id,
        product_id,
        quantity,
        total_price,
      });
    }

    const razorpayOrder = await razorpay.orders.create({
      amount: Math.round(totalAmount * 100),
      currency: "INR",
      receipt: `marketplace_${Date.now()}`,
    });

  /*  const orders = [];

    for (const item of validatedItems) {
      const order = await createOrder({
        buyer_id: null,
        consumer_id: req.user.id,
        farmer_id: item.farmer_id,
        product_id: item.product_id,
        quantity: item.quantity,
        total_price: item.total_price,
        payment_status: "Pending",
        razorpay_order_id: razorpayOrder.id,
      });

      orders.push(order);
    }

    await Promise.all(
      orders.map((order) =>
        createPayment({
          consumer_id: req.user.id,
          farmer_id: order.farmer_id,
          order_id: order.id,
          payment_type: "Marketplace",
          amount: order.total_price,
          razorpay_order_id: razorpayOrder.id,
          payment_status: "Pending",
        })
      )
    );*/

    res.status(200).json({
      success: true,
      razorpayOrder,
      items: validatedItems,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

const fetchConsumerOrders = async (req, res) => {

    try {

        const orders = await getConsumerOrders(req.user.id);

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

/*
=========================================
Farmer Marketplace Orders
=========================================
*/

const fetchFarmerMarketplaceOrders = async (
    req,
    res
) => {

    try {

        const orders =
            await getFarmerMarketplaceOrders(
                req.user.id
            );

        res.status(200).json({

            success: true,

            count: orders.length,

            orders,

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message,

        });

    }

};

/*
=========================================
Update Marketplace Order Status
=========================================
*/

const changeMarketplaceOrderStatus = async (

    req,

    res

) => {

    try {

        const { status } = req.body;

        const order = await updateMarketplaceOrderStatus(

            req.params.id,

            status

        );

        res.json({

            success: true,

            message: "Marketplace Order Updated",

            order,

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message,

        });

    }

};

const fetchConsumerOrderById = async (

req,

res

) => {

try{

const order =
await getConsumerOrderById(

req.params.id,

req.user.id

);

res.json({

success:true,

order

});

}

catch(error){

res.status(500).json({

success:false,

message:error.message

});

}

};

const fetchConsumerDashboard = async (req, res) => {
  try {
  
    const stats = await getConsumerDashboardStats(req.user.id);

    const wishlist = await wishlistCount(req.user.id);
    const cart = await cartCount(req.user.id);

    res.json({
      success: true,
      dashboard: {
        totalOrders: Number(stats.totalOrders || 0),
        marketplaceOrders: Number(stats.marketplaceOrders || 0),
        resaleOrders: Number(stats.resaleOrders || 0),

        pendingOrders: Number(stats.pendingOrders || 0),
        pendingMarketplace: Number(stats.pendingMarketplace || 0),
        pendingResale: Number(stats.pendingResale || 0),

        deliveredOrders: Number(stats.deliveredOrders || 0),
        deliveredMarketplace: Number(stats.deliveredMarketplace || 0),
        deliveredResale: Number(stats.deliveredResale || 0),

        wishlistCount: Number(wishlist || 0),
        cartCount: Number(cart || 0),
        totalSpent: Number(stats.totalSpent || 0)
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getConsumerRecentOrdersController = async (req,res)=>{

    try{

        const orders =
        await getConsumerRecentOrders(req.user.id);

        res.json({
            success:true,
            orders
        });

    }

    catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }

};

const updateMarketplaceTrackingController = async (req,res)=>{

    try{

        const{

            tracking_number,

            courier_name,

            estimated_delivery

        } = req.body;

        const order =
        await updateMarketplaceTracking(

            req.params.id,

            tracking_number,

            courier_name,

            estimated_delivery

        );

        res.json({

            success:true,

            message:"Tracking Updated",

            order

        });

    }

    catch(error){

        res.status(500).json({

            success:false,

            message:error.message

        });

    }

};


module.exports = {
  placeOrder,
  fetchFarmerOrders,
  fetchFarmerMarketplaceOrders,
  changeMarketplaceOrderStatus,
  changeOrderStatus,
  fetchBuyerOrders,
  fetchBuyerStats,
  createMarketplaceOrder,
  fetchConsumerOrders,
  fetchConsumerOrderById,
  fetchConsumerDashboard,
  getConsumerRecentOrdersController,
  updateMarketplaceTrackingController
};