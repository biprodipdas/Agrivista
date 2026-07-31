const pool = require("../config/db");

/*
=========================================
Create Payment
=========================================
*/
const createPayment = async ({
    buyer_id = null,
    farmer_id = null,
    consumer_id = null,

    contract_id = null,
    order_id = null,
    resale_order_id = null,

    inventory_id = null,
    warehouse_id = null,

    payment_type,
    amount,

    razorpay_order_id,
    razorpay_payment_id = null,
    razorpay_signature = null,

    payment_status = "Pending",
    payment_method = "Razorpay",

}) => {
    const result = await pool.query(
        `
        INSERT INTO payments (
    buyer_id,
    farmer_id,
    consumer_id,
    contract_id,
    order_id,
    resale_order_id,
    inventory_id,
    warehouse_id,
    payment_type,
    amount,
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    payment_status,
    payment_method
        )
        VALUES (
                $1, $2, $3, $4, $5, $6, $7, $8,
                $9, $10, $11, $12, $13, $14, $15
        )
        RETURNING *
        `,
        [
    buyer_id,
    farmer_id,
    consumer_id,
    contract_id,
    order_id,
    resale_order_id,
    inventory_id,
    warehouse_id,
    payment_type,
    amount,
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    payment_status,
    payment_method,
        ]
    );
    return result.rows[0];
};

/*
=========================================
Payment Success
=========================================
*/
const updatePaymentSuccess = async (
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature
) => {
    const result = await pool.query(
        `
        UPDATE payments
        SET
            razorpay_payment_id = $1,
            razorpay_signature = $2,
            payment_status = 'Paid',
            transaction_date = NOW()
        WHERE razorpay_order_id = $3
        RETURNING *
        `,
        [
            razorpay_payment_id,
            razorpay_signature,
            razorpay_order_id,
        ]
    );
    return result.rows[0];
};

/*
=========================================
Payment Failed
=========================================
*/
const updatePaymentFailed = async (razorpay_order_id) => {
    const result = await pool.query(
        `
        UPDATE payments
        SET payment_status = 'Failed'
        WHERE razorpay_order_id = $1
        RETURNING *
        `,
        [razorpay_order_id]
    );
    return result.rows[0];
};

/*
=========================================
Payment History
=========================================
*/
const getPaymentHistory = async (userId) => {
    const result = await pool.query(
        `
        SELECT *
        FROM payments
        WHERE
            buyer_id = $1
            OR farmer_id = $1
            OR consumer_id = $1
        ORDER BY id DESC
        `,
        [userId]
    );
    return result.rows;
};

/*
=========================================
Single Payment
=========================================
*/
const getPaymentById = async (id) => {
    const result = await pool.query(
        `
        SELECT *
        FROM payments
        WHERE id = $1
        `,
        [id]
    );
    return result.rows[0];
};

/*
=========================================
Find Payment By Razorpay Order
=========================================
*/
const getPaymentByRazorpayOrderId = async (razorpay_order_id) => {
    const result = await pool.query(
        `
        SELECT *
        FROM payments
        WHERE razorpay_order_id = $1
        `,
        [razorpay_order_id]
    );
    return result.rows[0];
};

/*
=========================================
Update Payment Method
=========================================
*/
const updatePaymentMethod = async (paymentId, method) => {
    const result = await pool.query(
        `
        UPDATE payments
        SET payment_method = $1
        WHERE id = $2
        RETURNING *
        `,
        [method, paymentId]
    );
    return result.rows[0];
};

/*
=========================================
Payment Statistics
=========================================
*/
const getPaymentStats = async () => {
    const result = await pool.query(
        `
        SELECT
            COUNT(*) AS total_payments,
            COUNT(
                CASE
                    WHEN payment_status = 'Paid' THEN 1
                END
            ) AS paid_payments,
            COUNT(
                CASE
                    WHEN payment_status = 'Pending' THEN 1
                END
            ) AS pending_payments,
            COUNT(
                CASE
                    WHEN payment_status = 'Failed' THEN 1
                END
            ) AS failed_payments,
            COALESCE(
                SUM(
                    CASE
                        WHEN payment_status = 'Paid' THEN amount
                    END
                ),
                0
            ) AS total_revenue
        FROM payments
        `
    );
    return result.rows[0];
};


const getBuyerTotalSpent = async (buyerId) => {
    const result = await pool.query(
        `
        SELECT 
            COALESCE(SUM(amount), 0) AS total_spent
        FROM payments
        WHERE 
            buyer_id = $1
            AND payment_status IN ('Paid', 'Success')
            AND payment_type IN ('Contract Token', 'Contract Final')
        `,
        [buyerId]
    );

    return parseFloat(result.rows[0].total_spent);
};

module.exports = {
    createPayment,
    updatePaymentSuccess,
    updatePaymentFailed,
    getPaymentHistory,
    getPaymentById,
    getPaymentByRazorpayOrderId,
    updatePaymentMethod,
    getPaymentStats,
    getBuyerTotalSpent,
};