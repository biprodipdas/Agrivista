const crypto = require("crypto");
const razorpay = require("../config/razorpay");

const {
    createPayment,
    updatePaymentSuccess,
    getPaymentHistory,
    getPaymentById,
    getBuyerTotalSpent,
} = require("../models/paymentModel");

const {
    createResaleOrder,
    getResaleOrderById,
    updateResaleOrderPaymentSuccess,
} = require("../models/resaleOrderModel");

const {
    getResaleListingById,
    reduceListingQuantity,
    updateResaleListing,
} = require("../models/resaleModel");

const {
    getContractById,
    updateContractStatus,
} = require("../models/contractModel");

const { createInventory } = require("../models/inventoryModel");
const { createWarehouse ,
    getWarehouseById,
    updateWarehouseStock,
} = require("../models/warehouseModel");

const {
    createOrder,
    getOrderById,
    updateOrderPaymentSuccess,
} = require("../models/orderModel");

const { reduceProductStock } = require("../models/productModel");

// =========================================
// Payment History & Fetch
// =========================================

const fetchPaymentHistory = async (req, res) => {
    try {
        const payments = await getPaymentHistory(req.user.id);
        res.json({
            success: true,
            payments,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const fetchPaymentById = async (req, res) => {
    try {
        const payment = await getPaymentById(req.params.id);
        res.json({
            success: true,
            payment,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// =========================================
// Create Contract Payment
// =========================================

const createContractPayment = async (req, res) => {
    try {
        const { contractId, paymentStage } = req.body;
        const contract = await getContractById(contractId);

        if (!contract) {
            return res.status(404).json({
                success: false,
                message: "Contract Not Found",
            });
        }

        let amount = 0;
        if (paymentStage === "token") {
            amount = Number(contract.token_amount);
        } else {
            amount = Number(contract.agreed_price) - Number(contract.token_amount);
        }

        const razorpayOrder = await razorpay.orders.create({
            amount: amount * 100,
            currency: "INR",
            receipt: `contract_${contract.id}_${paymentStage}`,
        });

        await createPayment({
            buyer_id: contract.buyer_id,
            farmer_id: contract.farmer_id,
            contract_id: contract.id,
            payment_type: paymentStage === "token" ? "Contract Token" : "Contract Final",
            amount,
            razorpay_order_id: razorpayOrder.id,
            payment_method: "Razorpay",
        });

        res.json({
            success: true,
            order: razorpayOrder,
            amount,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// =========================================
// Create Marketplace Payment
// =========================================

const createMarketplacePayment = async (req, res) => {
    try {
        const { orderId } = req.body;
        const order = await getOrderById(orderId);

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order Not Found",
            });
        }

        const razorpayOrder = await razorpay.orders.create({
            amount: Number(order.total_price) * 100,
            currency: "INR",
            receipt: `order_${order.id}`,
        });

        await createPayment({
            consumer_id: req.user.id,
            farmer_id: order.farmer_id,
            order_id: order.id,
            payment_type: "Marketplace",
            amount: order.total_price,
            razorpay_order_id: razorpayOrder.id,
            payment_method: "Razorpay",
        });

        res.json({
            success: true,
            order: razorpayOrder,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// =========================================
// Verify Contract Payment
// =========================================

const verifyContractPayment = async (req, res) => {
    try {
        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature,
            contractId,
            paymentStage,
        } = req.body;

        const body = razorpay_order_id + "|" + razorpay_payment_id;
        const expected = crypto
            .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
            .update(body)
            .digest("hex");

        if (expected !== razorpay_signature) {
            return res.status(400).json({
                success: false,
                message: "Invalid Signature",
            });
        }

        await updatePaymentSuccess(
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature
        );

        const contract = await getContractById(contractId);

        if (paymentStage === "token") {
            await updateContractStatus(contractId, "token_paid");
        } else {
            await updateContractStatus(contractId, "completed");

            const inventory = await createInventory({
                buyer_id: contract.buyer_id,
                contract_id: contract.id,
                product_id: contract.product_id,
                quantity: contract.quantity,
                purchase_price: contract.agreed_price,
            });

            await createWarehouse({
                buyer_id: contract.buyer_id,
                inventory_id: inventory.id,
                product_id: contract.product_id,
                available_quantity: contract.quantity,
            });
        }

        res.json({
            success: true,
            message: "Payment Successful",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// =========================================
// Verify Marketplace Payment
// =========================================

const verifyMarketplacePayment = async (req, res) => {
    try {
        const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    items,
        } = req.body;

        const body = razorpay_order_id + "|" + razorpay_payment_id;
        const expected = crypto
            .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
            .update(body)
            .digest("hex");

        if (expected !== razorpay_signature) {
            return res.status(400).json({
                success: false,
                message: "Invalid Signature",
            });
        }

        const payment = await updatePaymentSuccess(
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature
        );

           const orders = [];

for (const item of items) {

    const order = await createOrder({

        buyer_id: null,

        consumer_id: req.user.id,

        farmer_id: item.farmer_id,

        product_id: item.product_id,

        quantity: item.quantity,

        total_price: item.total_price,

        payment_status: "Paid",

        razorpay_order_id,
         razorpay_payment_id,

    });

    orders.push(order);

}

for (const order of orders) {

    await createPayment({

        consumer_id: req.user.id,

        farmer_id: order.farmer_id,

        order_id: order.id,

        payment_type: "Marketplace",

        amount: order.total_price,

        razorpay_order_id,

        razorpay_payment_id,

        razorpay_signature,

        payment_method: "Razorpay",

        payment_status: "Success",

    });

}

// Reduce Product Stock
for (const order of orders) {

    await reduceProductStock(

        order.product_id,

        order.quantity

    );

}
    return res.json({
    success: true,
    message: "Marketplace Payment Successful",
    orders,
    payment,
});
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// =========================================
// Create Resale Payment
// =========================================

const createResalePayment = async (req, res) => {
  try {
    const { items } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No resale items found",
      });
    }

    let grandTotal = 0;
    const validatedItems = [];

    for (const item of items) {
      const listing = await getResaleListingById(
        item.resale_listing_id
      );

      if (!listing) {
        return res.status(404).json({
          success: false,
          message: `Listing ${item.resale_listing_id} Not Found`,
        });
      }

      if (
        Number(item.quantity) >
        Number(listing.available_quantity)
      ) {
        return res.status(400).json({
          success: false,
          message: `${listing.name} stock is insufficient`,
        });
      }

      const totalPrice =
        Number(item.quantity) *
        Number(listing.price_per_unit);

      grandTotal += totalPrice;

      validatedItems.push({
        resale_listing_id: item.resale_listing_id,
        buyer_id: listing.buyer_id,
        warehouse_id: listing.warehouse_id,
        quantity: item.quantity,
        total_price: totalPrice,
      });
    }

    const razorpayOrder =
      await razorpay.orders.create({
        amount: grandTotal * 100,
        currency: "INR",
        receipt: `resale_${Date.now()}`,
      });

    res.json({
      success: true,
      order: razorpayOrder,
      items: validatedItems,
      total: grandTotal,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// =========================================
// Verify Resale Payment
// =========================================

const verifyResalePayment = async (req, res) => {

  try {

    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      items,
    } = req.body;

    const body =
      razorpay_order_id +
      "|" +
      razorpay_payment_id;

    const expected = crypto
      .createHmac(
        "sha256",
        process.env.RAZORPAY_KEY_SECRET
      )
      .update(body)
      .digest("hex");

    if (expected !== razorpay_signature) {

      return res.status(400).json({
        success: false,
        message: "Invalid Signature",
      });

    }

    const orders = [];

    for (const item of items) {

      const resaleOrder =
        await createResaleOrder({

          consumer_id: req.user.id,

          buyer_id: item.buyer_id,

          resale_listing_id:
            item.resale_listing_id,

          quantity: item.quantity,

          total_price: item.total_price,

          payment_status: "Paid",

          razorpay_order_id,

        });

      orders.push(resaleOrder);

      await createPayment({

        consumer_id: req.user.id,

        buyer_id: item.buyer_id,

        resale_order_id: resaleOrder.id,

        payment_type: "Resale",

        amount: item.total_price,

        razorpay_order_id,

        payment_status: "Success",

        payment_method: "Razorpay",

      });

      const listing =
        await getResaleListingById(
          item.resale_listing_id
        );

      if (listing) {

        const updatedListing =
          await reduceListingQuantity(
            listing.id,
            item.quantity
          );

        if (
          Number(updatedListing.available_quantity) <= 0
        ) {

          await updateResaleListing(
            listing.id,
            {
              quantity:
                updatedListing.quantity,

              available_quantity: 0,

              price_per_unit:
                updatedListing.price_per_unit,

              description:
                updatedListing.description,

              status: "Sold",
            }
          );

        }

        const warehouse =
          await getWarehouseById(
            listing.warehouse_id
          );

        if (warehouse) {

          await updateWarehouseStock(
            warehouse.id,
            {
              available_quantity:
                warehouse.available_quantity,

              reserved_quantity:
                Number(warehouse.reserved_quantity) -
                Number(item.quantity),

              damaged_quantity:
                warehouse.damaged_quantity,

              batch_number:
                warehouse.batch_number,

              expiry_date:
                warehouse.expiry_date,

              storage_location:
                warehouse.storage_location,
            }
          );

        }

      }

    }

    res.json({
      success: true,
      message: "Resale Payment Successful",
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

const fetchBuyerTotalSpent = async (req, res) => {
    try {
        const buyerId = req.user.id; // Logged-in Buyer
        const totalSpent = await getBuyerTotalSpent(buyerId);

        res.status(200).json({
            success: true,
            totalSpent,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = {
    fetchPaymentHistory,
    fetchPaymentById,
   
    createContractPayment,
    verifyContractPayment,

    createMarketplacePayment,
    verifyMarketplacePayment,

    createResalePayment,
    verifyResalePayment,

    fetchBuyerTotalSpent,

};