const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const authRoutes =
  require("./routes/authRoutes");

const productRoutes =
require("./routes/productRoutes");  

const cartRoutes =
  require(
    "./routes/cartRoutes"
  );

  const orderRoutes =
  require(
    "./routes/orderRoutes"
  );

  const reviewRoutes =
  require(
   "./routes/reviewRoutes"
 );

 const wishlistRoutes =
require("./routes/wishlistRoutes");

const contractRoutes =
require(
 "./routes/contractRoutes"
);
const inventoryRoutes =
require("./routes/inventoryRoutes");

const warehouseRoutes =
require("./routes/warehouseRoutes");

const paymentRoutes =
require("./routes/paymentRoutes");


const statsRoute = require("./routes/statsRoute");
const aiRoutes = require("./routes/aiRoutes");
const resaleRoutes = require("./routes/resaleRoutes");
const resaleOrderRoutes = require("./routes/resaleOrderRoutes");

const adminRoutes = require('./routes/adminRoutes');



app.use("/api/negotiations", require("./routes/negotiationRoutes"));

const paymentAccountRoutes = require('./routes/paymentAccountRoutes');
app.use('/api/payments', paymentAccountRoutes);


const payoutRoutes = require('./routes/payoutRoutes');
app.use('/api/payouts', payoutRoutes);

app.use(
  "/api/auth",
  authRoutes
);

app.use(
  "/api",
  productRoutes
);

app.use(
 "/api",
 contractRoutes
);

app.use(
  "/api",
  cartRoutes
);

app.use(
  "/api",
  orderRoutes
);

app.use(
  "/api",
  reviewRoutes
);

app.use(
  "/api",
  wishlistRoutes
);

app.use(
  "/api/inventory",
  inventoryRoutes
);

app.use(
  "/api/warehouse",
  warehouseRoutes
);

app.use(
  "/api/payments",
  paymentRoutes
);

app.use("/api", statsRoute);

app.use("/api/ai", aiRoutes);

app.use("/api/resale", resaleRoutes);

app.use("/api/resale-orders", resaleOrderRoutes);


app.use("/api/admin", adminRoutes);

// Health Check Endpoint
app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK", message: "Server is healthy" });
});

module.exports = app;