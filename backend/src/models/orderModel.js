const pool = require("../config/db");

const createOrder = async ({
    buyer_id = null,
    consumer_id = null,
    farmer_id,
    product_id,
    quantity,
    total_price,
    payment_status = "Pending",
    razorpay_order_id = null
     
}) => {

    const result = await pool.query(
        `
        INSERT INTO orders
        (
            buyer_id,
            consumer_id,
            farmer_id,
            product_id,
            quantity,
            total_price,
            payment_status,
            razorpay_order_id
           
        )
        VALUES
        ($1,$2,$3,$4,$5,$6,$7,$8)
        RETURNING *
        `,
        [
            buyer_id,
            consumer_id,
            farmer_id,
            product_id,
            quantity,
            total_price,
            payment_status,
            razorpay_order_id
           
        ]
    );

    return result.rows[0];
};

const getFarmerOrders = async (
farmerId
) => {

const result =
await pool.query(
`
SELECT
o.id,
o.quantity,
o.total_price,
o.status,
o.created_at,


    p.name AS product_name,

    u.name AS buyer_name,
    u.email AS buyer_email

  FROM orders o

  JOIN products p
  ON o.product_id = p.id

  JOIN users u
  ON o.buyer_id = u.id

  WHERE o.farmer_id = $1

  ORDER BY o.id DESC
  `,
  [farmerId]
);


return result.rows;
};

const updateOrderStatus = async (
    orderId,
    status
) => {

    let query = `
        UPDATE orders
        SET status = $1
    `;

    if (status === "Processing") {
        query += `, processing_at = NOW()`;
    }

    if (status === "Shipped") {
        query += `, shipped_at = NOW()`;
    }

    if (status === "Delivered") {
        query += `, delivered_at = NOW()`;
    }

    query += `
        WHERE id = $2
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

const getBuyerOrders = async (
buyerId
) => {

const result =
await pool.query(
`
SELECT
o.id,
o.quantity,
o.total_price,
o.status,
o.created_at,


    p.name AS product_name,
    p.image AS product_image,

    u.name AS farmer_name

  FROM orders o

  JOIN products p
  ON o.product_id = p.id

  JOIN users u
  ON o.farmer_id = u.id

  WHERE o.buyer_id = $1

  ORDER BY o.id DESC
  `,
  [buyerId]
);


return result.rows;
};

const getBuyerStats = async (
buyerId
) => {

const result =
await pool.query(
`
SELECT


  COUNT(*) AS total_orders,

  COUNT(
    CASE
      WHEN status = 'Pending'
      THEN 1
    END
  ) AS pending_orders,

  COUNT(
    CASE
      WHEN status = 'Delivered'
      THEN 1
    END
  ) AS delivered_orders

  FROM orders

  WHERE buyer_id = $1
  `,
  [buyerId]
);


return result.rows[0];
};

const getOrderById = async (id) => {

  const result = await pool.query(
    `
    SELECT *
    FROM orders
    WHERE id=$1
    `,
    [id]
  );

  return result.rows[0];

};

const getConsumerOrders = async (consumerId) => {

    const result = await pool.query(
        `
        SELECT
            o.*,
            p.name AS product_name,
            p.image AS product_image,
            u.name AS farmer_name

        FROM orders o

        JOIN products p
            ON o.product_id=p.id

        JOIN users u
            ON o.farmer_id=u.id

        WHERE o.consumer_id=$1

        ORDER BY o.created_at DESC
        `,
        [consumerId]
    );

    return result.rows;
};

const updateOrderPaymentStatus = async (
  id,
  payment_status
) => {

  const result = await pool.query(
    `
    UPDATE orders

    SET payment_status=$1

    WHERE id=$2

    RETURNING *
    `,
    [
      payment_status,
      id,
    ]
  );

  return result.rows[0];

};

const updateOrderPaymentSuccess = async (

    orderId,

    razorpay_payment_id,

    razorpay_signature,

    payment_method = "Razorpay"

) => {

    const result =
    await pool.query(

    `

    UPDATE orders

    SET

    payment_status='Paid',

    razorpay_payment_id=$1,

    razorpay_signature=$2,

    payment_method=$3

    WHERE id=$4

    RETURNING *

    `,

    [

        razorpay_payment_id,

        razorpay_signature,

        payment_method,

        orderId,

    ]

    );

    return result.rows[0];

};

const getFarmerMarketplaceOrders = async (farmerId) => {

    const result = await pool.query(
        `
        SELECT

            o.id,
            o.quantity,
            o.total_price,
            o.status,
            o.payment_status,
            o.created_at,
            o.estimated_delivery,
            o.tracking_number,
            o.courier_name,
            
            p.name AS product_name,
            p.image AS product_image,

            u.id AS consumer_id,
            u.name AS consumer_name,
            u.email AS consumer_email

        FROM orders o

        JOIN products p
            ON o.product_id = p.id

        JOIN users u
            ON o.consumer_id = u.id

        WHERE
            o.farmer_id = $1
            AND o.consumer_id IS NOT NULL

        ORDER BY o.created_at DESC
        `,
        [farmerId]
    );

    return result.rows;

};

const updateMarketplaceOrderStatus = async (orderId,status)=>{

    let query=`
        UPDATE orders
        SET status=$1
    `;

    if(status==="Processing"){
        query+=`, processing_at=NOW()`;
    }

    if(status==="Shipped"){
        query+=`, shipped_at=NOW()`;
    }

    if(status==="Delivered"){
        query+=`, delivered_at=NOW()`;
    }

    query+=`
        WHERE id=$2
        RETURNING *
    `;

    const result=await pool.query(query,[

        status,

        orderId

    ]);

    return result.rows[0];

};

const getConsumerOrderById = async (
    orderId,
    consumerId
) => {

    const result = await pool.query(
        `
        SELECT

            o.*,

            p.name AS product_name,

            p.image AS product_image,

            u.name AS farmer_name

        FROM orders o

        JOIN products p
            ON p.id=o.product_id

        JOIN users u
            ON u.id=o.farmer_id

        WHERE

            o.id=$1

        AND

            o.consumer_id=$2
        `,
        [
            orderId,
            consumerId
        ]
    );

    return result.rows[0];

};

const getConsumerDashboardStats = async (consumerId) => {
  const result = await pool.query(
    `
    SELECT 
      -- Marketplace (Farmer Direct) Orders Stats
      COUNT(o.id) AS marketplace_orders,
      COUNT(CASE WHEN o.status = 'Pending' THEN 1 END) AS pending_marketplace,
      COUNT(CASE WHEN o.status = 'Delivered' THEN 1 END) AS delivered_marketplace,
      COALESCE(SUM(o.total_price), 0) AS marketplace_spent,

      -- Resale (Buyer Resale) Orders Stats
      (SELECT COUNT(ro.id) FROM resale_orders ro WHERE ro.consumer_id = $1) AS resale_orders,
      (SELECT COUNT(ro.id) FROM resale_orders ro WHERE ro.consumer_id = $1 AND ro.order_status = 'Pending') AS pending_resale,
      (SELECT COUNT(ro.id) FROM resale_orders ro WHERE ro.consumer_id = $1 AND ro.order_status = 'Delivered') AS delivered_resale,
      COALESCE((SELECT SUM(ro.total_price) FROM resale_orders ro WHERE ro.consumer_id = $1), 0) AS resale_spent

    FROM orders o
    WHERE o.consumer_id = $1
    `,
    [consumerId]
  );

  const row = result.rows[0] || {};

  const mpOrders = parseInt(row.marketplace_orders || 0);
  const rsOrders = parseInt(row.resale_orders || 0);

  const mpPending = parseInt(row.pending_marketplace || 0);
  const rsPending = parseInt(row.pending_resale || 0);

  const mpDelivered = parseInt(row.delivered_marketplace || 0);
  const rsDelivered = parseInt(row.delivered_resale || 0);

  const mpSpent = parseFloat(row.marketplace_spent || 0);
  const rsSpent = parseFloat(row.resale_spent || 0);

  return {
    totalOrders: mpOrders + rsOrders,
    marketplaceOrders: mpOrders,
    resaleOrders: rsOrders,

    pendingOrders: mpPending + rsPending,
    pendingMarketplace: mpPending,
    pendingResale: rsPending,

    deliveredOrders: mpDelivered + rsDelivered,
    deliveredMarketplace: mpDelivered,
    deliveredResale: rsDelivered,

    totalSpent: mpSpent + rsSpent
  };
};

const getConsumerRecentOrders = async (consumerId) => {
  const result = await pool.query(
    `
    SELECT * FROM (
      -- Farmer Orders
      SELECT 
        o.id,
        o.status,
        o.total_price,
        o.created_at,
        p.name AS product_name,
        p.image AS product_image,
        FALSE AS is_resale
      FROM orders o
      JOIN products p ON p.id = o.product_id
      WHERE o.consumer_id = $1

      UNION ALL

      -- Resale Orders
      SELECT 
        ro.id,
        ro.order_status AS status,
        ro.total_price,
        ro.created_at,
        p.name AS product_name,
        p.image AS product_image,
        TRUE AS is_resale
      FROM resale_orders ro
      LEFT JOIN resale_listings rl ON ro.resale_listing_id = rl.id
      LEFT JOIN products p ON rl.product_id = p.id
      WHERE ro.consumer_id = $1
    ) combined_orders
    ORDER BY created_at DESC
    LIMIT 5
    `,
    [consumerId]
  );

  return result.rows;
};

const updateMarketplaceTracking = async (
    orderId,
    tracking_number,
    courier_name,
    estimated_delivery
) => {

    const result = await pool.query(
        `
        UPDATE orders

        SET

        tracking_number = $1,

        courier_name = $2,

        estimated_delivery = $3

        WHERE id = $4

        RETURNING *
        `,
        [
            tracking_number,
            courier_name,
            estimated_delivery,
            orderId
        ]
    );

    return result.rows[0];
};


module.exports = {
createOrder,
updateMarketplaceOrderStatus,
getFarmerMarketplaceOrders,
updateMarketplaceTracking,
getFarmerOrders,
updateOrderStatus,
getBuyerOrders,
getBuyerStats,
getOrderById,
updateOrderPaymentStatus,
updateOrderPaymentSuccess,
getConsumerOrders,
getConsumerOrderById,
getConsumerDashboardStats,
getConsumerRecentOrders
};
