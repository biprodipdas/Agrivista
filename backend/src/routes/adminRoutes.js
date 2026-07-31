const express = require('express');
const router = express.Router();

const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/adminMiddleware');

const { adminDashboard } = require('../controllers/adminController');
const { fetchUsers, fetchUserById, updateUserStatus, updateUserRole, removeUser, } = require('../controllers/adminUserController');
const { fetchProducts, fetchProductById, changeProductStatus, removeProduct, } = require('../controllers/adminProductController');
const {
  fetchResaleListings,
  fetchResaleListingById,
  changeResaleListingStatus,
  editResaleListing,
  removeResaleListing,
} = require('../controllers/adminResaleListingController');

const { fetchContracts, fetchContractById, changeContractStatus, markDispute, } = require('../controllers/adminContractController');

const {
  fetchOrders,
  fetchOrderById,
  changeOrderStatus,
  changeTracking,
  cancelOrderByAdmin,
  refundOrderByAdmin,
} = require('../controllers/adminOrderController');

const {
  fetchWarehouses,
  fetchInventory,
  adjustStock,
  markDamaged,
  transferStock,
} = require('../controllers/adminWarehouseController');

const {
  fetchPaymentAccounts,
  verifyAccount,
  fetchPayouts,
  approvePayoutRequest,
  rejectPayoutRequest,
  fetchTransactions,
} = require('../controllers/adminPaymentController');


const {
  fetchOverview,
  fetchRevenueTrend,
  fetchOrdersTrend,
  fetchUserGrowth,
  fetchCategorySales,
  fetchTopFarmers,
  fetchTopProducts,
  fetchWarehouseUtilization,
} = require('../controllers/adminAnalyticsController');



router.get(
  '/dashboard',
  protect,
  adminOnly,
  adminDashboard
);

router.get('/users', protect, adminOnly, fetchUsers);
router.get('/users/:id', protect, adminOnly, fetchUserById);
router.patch('/users/:id/status', protect, adminOnly, updateUserStatus);
router.patch('/users/:id/role', protect, adminOnly, updateUserRole);
router.delete('/users/:id', protect, adminOnly, removeUser);

router.get('/products', protect, adminOnly, fetchProducts);
router.get('/products/:id', protect, adminOnly, fetchProductById);
router.patch('/products/:id/status', protect, adminOnly, changeProductStatus);
router.delete('/products/:id', protect, adminOnly, removeProduct);

router.get(
  '/resale-listings',
  protect,
  adminOnly,
  fetchResaleListings
);

router.get(
  '/resale-listings/:id',
  protect,
  adminOnly,
  fetchResaleListingById
);

router.patch(
  '/resale-listings/:id/status',
  protect,
  adminOnly,
  changeResaleListingStatus
);

router.put(
  '/resale-listings/:id',
  protect,
  adminOnly,
  editResaleListing
);

router.delete(
  '/resale-listings/:id',
  protect,
  adminOnly,
  removeResaleListing
);

router.get( '/contracts', protect, adminOnly, fetchContracts ); 
router.get( '/contracts/:id', protect, adminOnly, fetchContractById ); 
router.patch( '/contracts/:id/status', protect, adminOnly, changeContractStatus ); 
router.patch( '/contracts/:id/dispute', protect, adminOnly, markDispute );

router.get(
  '/orders',
  protect,
  adminOnly,
  fetchOrders
);

router.get(
  '/orders/:id',
  protect,
  adminOnly,
  fetchOrderById
);

router.patch(
  '/orders/:id/status',
  protect,
  adminOnly,
  changeOrderStatus
);

router.patch(
  '/orders/:id/tracking',
  protect,
  adminOnly,
  changeTracking
);

router.patch(
  '/orders/:id/cancel',
  protect,
  adminOnly,
  cancelOrderByAdmin
);

router.patch(
  '/orders/:id/refund',
  protect,
  adminOnly,
  refundOrderByAdmin
);

/*
=========================================
Warehouse & Inventory
=========================================
*/

router.get(
  '/warehouses',
  protect,
  adminOnly,
  fetchWarehouses
);

router.get(
  '/inventory',
  protect,
  adminOnly,
  fetchInventory
);

router.patch(
  '/inventory/:id/adjust',
  protect,
  adminOnly,
  adjustStock
);

router.patch(
  '/inventory/:id/damaged',
  protect,
  adminOnly,
  markDamaged
);

router.post(
  '/inventory/transfer',
  protect,
  adminOnly,
  transferStock
);

/*
=========================================
Payment & Settlement Control
=========================================
*/

// Payment accounts
router.get(
  '/payments',
  protect,
  adminOnly,
  fetchPaymentAccounts
);

router.patch(
  '/payments/:id/verify',
  protect,
  adminOnly,
  verifyAccount
);

// Payouts
router.get(
  '/payouts',
  protect,
  adminOnly,
  fetchPayouts
);

router.patch(
  '/payouts/:id/approve',
  protect,
  adminOnly,
  approvePayoutRequest
);

router.patch(
  '/payouts/:id/reject',
  protect,
  adminOnly,
  rejectPayoutRequest
);

// Transaction ledger
router.get(
  '/transactions',
  protect,
  adminOnly,
  fetchTransactions
);


/*
=========================================
Analytics Dashboard
=========================================
*/

// KPI overview
router.get(
  '/analytics/overview',
  protect,
  adminOnly,
  fetchOverview
);

// Revenue trend
router.get(
  '/analytics/revenue-trend',
  protect,
  adminOnly,
  fetchRevenueTrend
);

// Orders trend
router.get(
  '/analytics/orders-trend',
  protect,
  adminOnly,
  fetchOrdersTrend
);

// User growth
router.get(
  '/analytics/user-growth',
  protect,
  adminOnly,
  fetchUserGrowth
);

// Category sales
router.get(
  '/analytics/category-sales',
  protect,
  adminOnly,
  fetchCategorySales
);

// Top farmers
router.get(
  '/analytics/top-farmers',
  protect,
  adminOnly,
  fetchTopFarmers
);

// Top products
router.get(
  '/analytics/top-products',
  protect,
  adminOnly,
  fetchTopProducts
);

// Warehouse utilization
router.get(
  '/analytics/warehouse-utilization',
  protect,
  adminOnly,
  fetchWarehouseUtilization
);



module.exports = router;