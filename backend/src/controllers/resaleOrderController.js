const {

    getConsumerResaleOrders,
    getConsumerResaleOrderById,
    getBuyerResaleOrderById,
    getBuyerResaleOrders,
    updateResaleOrderStatus,
    dispatchResaleOrder,
} = require("../models/resaleOrderModel");

/*
=========================================
Consumer My Resale Orders
=========================================
*/

const fetchMyResaleOrders = async (req, res) => {

    try {
        const orders =
            await getConsumerResaleOrders(
                req.user.id
            );

        return res.json({
            success: true,
            orders,
        });
    }

    catch (error) {
        return res.status(500).json({

            success: false,

            message: error.message,
        });
    }
};

/*
=========================================
Consumer Single Resale Order
=========================================
*/

const fetchSingleResaleOrder = async (
    req,
    res
) => {

    try {

        const order =
            await getConsumerResaleOrderById(
                req.params.id
            );

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order Not Found",
            });
        }

        return res.json({
            success: true,
            order,
        });
    }

    catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

/*
=========================================
Buyer Incoming Resale Orders
=========================================
*/

const fetchBuyerIncomingOrders = async (
    req,
    res
) => {
    try {
        const orders =
            await getBuyerResaleOrders(
                req.user.id
            );
        return res.json({
            success: true,
            orders,
        });
    }

    catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

/*
=========================================
Buyer Update Resale Order Status
=========================================
*/

const updateStatus = async (
    req,
    res
) => {

    try {
        const {
            status,
        } = req.body;

        const allowedStatus = [
            "Pending",
            "Confirmed",
            "Packed",
            "Dispatched",
            "Delivered",
            "Cancelled",
        ];

        if (
            !allowedStatus.includes(status)
        ) {
            return res.status(400).json({

                success: false,
                message: "Invalid Status",
            });
        }
        const order =
            await updateResaleOrderStatus(
                req.params.id,
                status
            );
        return res.json({
            success: true,
            message: "Order Status Updated",
            order,
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const dispatchResaleOrderController = async (req, res) => {

    try {

        const { id } = req.params;

        const {

            courier_name,

            tracking_number,

            estimated_delivery,

        } = req.body;

        const order = await dispatchResaleOrder(

            id,

            courier_name,

            tracking_number,

            estimated_delivery

        );

        if (!order) {

            return res.status(404).json({

                success: false,

                message: "Resale Order Not Found",

            });

        }

        return res.json({

            success: true,

            message: "Order Dispatched Successfully",

            order,

        });

    } catch (error) {

        return res.status(500).json({

            success: false,

            message: error.message,

        });

    }

};

const fetchBuyerSingleOrder = async (
    req,
    res
) => {

    try {

        const order =
            await getBuyerResaleOrderById(

                req.params.id,

                req.user.id

            );

        if (!order) {

            return res.status(404).json({

                success:false,

                message:"Order Not Found"

            });

        }

        return res.json({

            success:true,

            order

        });

    }

    catch(error){

        return res.status(500).json({

            success:false,

            message:error.message

        });

    }

};

module.exports = {

    fetchMyResaleOrders,
    fetchSingleResaleOrder,
    fetchBuyerIncomingOrders,
    fetchBuyerSingleOrder,
    updateStatus,
    dispatchResaleOrderController
};