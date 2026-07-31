const pool = require("../config/db");

/*
=========================================
Create Resale Order
=========================================
*/
const createResaleOrder = async ({
    consumer_id,
    buyer_id,
    resale_listing_id,
    quantity,
    total_price,
    payment_status = "Pending",
    order_status = "Pending",
    razorpay_order_id = null,
}) => {

    const result = await pool.query(
        `
        INSERT INTO resale_orders
        (
            consumer_id,
            buyer_id,
            resale_listing_id,
            quantity,
            total_price,
            payment_status,
            order_status,
            razorpay_order_id
        )
        VALUES
        ($1,$2,$3,$4,$5,$6,$7,$8)
        RETURNING *
        `,
        [
            consumer_id,
            buyer_id,
            resale_listing_id,
            quantity,
            total_price,
            payment_status,
            order_status,
            razorpay_order_id,
        ]
    );

    return result.rows[0];
};

/*
=========================================
Get Resale Order By ID
=========================================
*/
const getResaleOrderById = async (id) => {

    const result = await pool.query(
        `
        SELECT
            ro.*,

            p.name,
            p.image,
            p.unit,

            u1.name AS consumer_name,
            u2.name AS buyer_name

        FROM resale_orders ro

        LEFT JOIN resale_listings rl
            ON ro.resale_listing_id = rl.id

        LEFT JOIN products p
            ON rl.product_id = p.id

        LEFT JOIN users u1
            ON ro.consumer_id = u1.id

        LEFT JOIN users u2
            ON ro.buyer_id = u2.id

        WHERE ro.id = $1
        `,
        [id]
    );

    return result.rows[0];
};

/*
=========================================
Consumer Resale Orders
=========================================
*/
/*
=========================================
Consumer Resale Orders
=========================================
*/

const getConsumerResaleOrders = async (consumerId) => {

    const result = await pool.query(

        `
        SELECT

            ro.*,

            p.name,
            p.image,
            p.unit,
            p.location,

            u.name AS seller_name,

            r.price_per_unit

        FROM resale_orders ro

        LEFT JOIN resale_listings r
            ON ro.resale_listing_id = r.id

        LEFT JOIN products p
            ON r.product_id = p.id

        LEFT JOIN users u
            ON r.buyer_id = u.id

        WHERE ro.consumer_id = $1

        ORDER BY ro.created_at DESC
        `,

        [consumerId]

    );

    return result.rows;

};
/*
=========================================
Buyer Resale Orders
=========================================
*/
const getBuyerResaleOrders = async (buyerId) => {

    const result = await pool.query(
        `
        SELECT
            ro.*,

            p.name,
            p.image,
            p.unit,

            u.name AS consumer_name

        FROM resale_orders ro

        LEFT JOIN resale_listings rl
            ON ro.resale_listing_id = rl.id

        LEFT JOIN products p
            ON rl.product_id = p.id

        LEFT JOIN users u
            ON ro.consumer_id = u.id

        WHERE ro.buyer_id = $1

        ORDER BY ro.created_at DESC
        `,
        [buyerId]
    );

    return result.rows;
};

/*
=========================================
Buyer Single Resale Order
=========================================
*/

const getBuyerResaleOrderById = async (
    orderId,
    buyerId
) => {

    const result = await pool.query(
        `
        SELECT
            ro.*,

            p.name,
            p.image,
            p.unit,
            p.location,

            rl.description,
            rl.price_per_unit,

            u.name AS consumer_name

        FROM resale_orders ro

        LEFT JOIN resale_listings rl
            ON ro.resale_listing_id = rl.id

        LEFT JOIN products p
            ON rl.product_id = p.id

        LEFT JOIN users u
            ON ro.consumer_id = u.id

        WHERE
            ro.id = $1
        AND
            ro.buyer_id = $2
        `,
        [orderId, buyerId]
    );

    return result.rows[0];
};

/*
=========================================
Payment Success
=========================================
*/
const updateResaleOrderPaymentSuccess = async (
    orderId,
    razorpay_payment_id,
    payment_method = "Razorpay"
) => {

    const result = await pool.query(
        `
        UPDATE resale_orders

        SET

            payment_status='Paid',

            razorpay_payment_id=$1,

            payment_method=$2

        WHERE id=$3

        RETURNING *
        `,
        [
            razorpay_payment_id,
            payment_method,
            orderId,
        ]
    );

    return result.rows[0];
};

/*
=========================================
Update Order Status
=========================================
*/
const updateResaleOrderStatus = async (
    orderId,
    status
) => {

    let query = `
        UPDATE resale_orders
        SET order_status=$1
    `;
       
    if(status==="Dispatched"){

    query += `, dispatched_at=NOW()`;

}
 
    if(status==="Delivered"){

        query += `, delivered_at=NOW()`;

    }

    if(status==="Cancelled"){

        query += `, cancelled_at=NOW()`;

    }

    query += `
        WHERE id=$2
        RETURNING *
    `;

    const result = await pool.query(
        query,
        [
            status,
            orderId,
        ]
    );

    return result.rows[0];

};

/*
=========================================
Single Consumer Resale Order
=========================================
*/

const getConsumerResaleOrderById = async (id) => {

    const result = await pool.query(

        `
        SELECT

            ro.*,

            p.name,
            p.image,
            p.unit,
            p.location,

            u.name AS seller_name,

            rl.description,
            rl.price_per_unit

        FROM resale_orders ro

        LEFT JOIN resale_listings rl
            ON ro.resale_listing_id = rl.id

        LEFT JOIN products p
            ON rl.product_id = p.id

        LEFT JOIN users u
            ON rl.buyer_id = u.id

        WHERE ro.id = $1
        `,

        [id]

    );

    return result.rows[0];

};

const dispatchResaleOrder = async (
    orderId,
    courier_name,
    tracking_number,
    estimated_delivery
) => {

    const result = await pool.query(
        `
        UPDATE resale_orders
        SET
            courier_name = $1,
            tracking_number = $2,
            estimated_delivery = $3,
            dispatched_at = NOW(),
            order_status = 'Dispatched'
        WHERE id = $4
        RETURNING *
        `,
        [
            courier_name,
            tracking_number,
            estimated_delivery,
            orderId,
        ]
    );

    return result.rows[0];
};

module.exports = {
    createResaleOrder,
    getResaleOrderById,

    getConsumerResaleOrders,
    getBuyerResaleOrders,

    updateResaleOrderPaymentSuccess,
    updateResaleOrderStatus,

    getConsumerResaleOrderById,
    getBuyerResaleOrderById,
    
    dispatchResaleOrder,
};