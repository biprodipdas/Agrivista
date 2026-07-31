import { Routes, Route } from "react-router-dom";

import HomePage from "@/pages/home/HomePage";
import AboutPage from "@/pages/about/AboutPage";
import ContactPage from "@/pages/contact/ContactPage";

import Login from "@/pages/auth/Login";
import Register from "@/pages/auth/Register";
import ForgotPassword from '@/pages/auth/ForgotPassword';
import ResetPassword from '@/pages/auth/ResetPassword';

import MarketplacePage from "@/pages/marketplace/MarketplacePage";
import CartPage from "@/pages/cart/CartPage";
import ProductDetails from "@/pages/marketplace/ProductDetails";
import WishlistPage from "@/pages/wishlist/WishlistPage";
import ResaleProductDetails from "@/pages/marketplace/ResaleProductDetails"; 

import ConsumerDashboard from "@/pages/consumer/ConsumerDashboard";
import CheckoutPage from "@/pages/consumer/CheckoutPage";
import ResaleCheckoutPage from "@/pages/consumer/ResaleCheckoutPage";
import OrderSuccessPage from "@/pages/consumer/OrderSuccessPage";
import MyOrdersPage from "@/pages/consumer/MyOrdersPage";
import TrackOrderPage from "@/pages/consumer/TrackOrderPage";
import MyResaleOrders from "@/pages/consumer/MyResaleOrders";
import ResaleTrackOrder from "@/pages/consumer/ResaleTrackOrder";
import ConsumerProfile from "@/pages/consumer/ConsumerProfile";

import FarmerDashboard from "@/pages/farmer/FarmerDashboard";
import AddProduct from "@/pages/farmer/AddProduct";
import MyProducts from "@/pages/farmer/MyProducts";
import EditProduct from "@/pages/farmer/EditProduct";
import FarmerOrders from "@/pages/farmer/FarmerOrders";
import MarketplaceOrdersPage from "@/pages/farmer/MarketplaceOrdersPage";
import FarmerIncomingContracts from "@/pages/farmer/FarmerIncomingContracts";
import FarmerStatusGuide from "@/pages/farmer/FarmerStatusGuide";
import FarmerNegotiations from "@/pages/farmer/FarmerNegotiations";


import BuyerDashboard from "@/pages/buyer/BuyerDashboard";
import BuyerOrders from "@/pages/buyer/BuyerOrders";
import BuyerAvailableProducts from "@/pages/buyer/BuyerAvailableProducts";
import BuyerMyContracts from "@/pages/buyer/BuyerMyContracts";
import BuyerInventory from "@/pages/buyer/BuyerInventory";
import BuyerWarehouse from "@/pages/buyer/BuyerWarehouse";
import WarehouseDetails from "@/pages/buyer/WarehouseDetails";
import EditWarehouse from "@/pages/buyer/EditWarehouse";
import BuyerResaleListings from "@/pages/buyer/BuyerResaleListings"; 
import BuyerResaleEdit from "@/pages/buyer/BuyerResaleEdit"; 
import BuyerIncomingResaleOrders from "@/pages/buyer/BuyerIncomingResaleOrders";
import BuyerResaleOrderDetails from "@/pages/buyer/BuyerResaleOrderDetails";
import ProtectedRoute from "@/routes/ProtectedRoute";

import Dashboard from '@/pages/admin/Dashboard';
import Users from '@/pages/admin/Users';
import UserDetails from '@/pages/admin/UserDetails';
import Products from '@/pages/admin/Products'; 
import AdminProductDetails from '@/pages/admin/AdminProductDetails';
import AdminResaleListings from '@/pages/admin/AdminResaleListings';
import Contracts from '@/pages/admin/Contracts'; 
import ContractDetails from '@/pages/admin/ContractDetails';
import Orders from '@/pages/admin/Orders';
import OrderDetails from '@/pages/admin/OrderDetails';
import WarehouseInventory from '@/pages/admin/WarehouseInventory';
import Payments from '@/pages/admin/Payments';
import Payouts from '@/pages/admin/Payouts';
import Analytics from '@/pages/admin/Analytics';

import PaymentAccount from '@/pages/shared/PaymentAccount';
import RequestPayout from '@/pages/shared/RequestPayout';

const AppRouter = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path='/forgot-password' element={<ForgotPassword />} />
      <Route path='/reset-password/:token' element={<ResetPassword />} />
      <Route path="/marketplace" element={<MarketplacePage />} />
      <Route path="/wishlist" element={<WishlistPage />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
      <Route path="/resale-checkout" element={<ResaleCheckoutPage />} />
      <Route path="/order-success" element={<OrderSuccessPage />} />
      <Route path="/consumer/orders" element={<MyOrdersPage />} />
      <Route path="/consumer/orders/:id" element={<TrackOrderPage />} />
      <Route path="/consumer/resale-orders" element={<MyResaleOrders />} />
      <Route path="/consumer/resale-orders/:id" element={<ResaleTrackOrder />} />
     
      <Route path="/product/:id" element={<ProductDetails />} />
      
      <Route path="/resale-product/:id" element={<ResaleProductDetails />} />

      {/* Farmer Routes */}
      <Route
        path="/farmer/dashboard"
        element={
          <ProtectedRoute requiredRole="farmer">
            <FarmerDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/farmer/add-product"
        element={
          <ProtectedRoute requiredRole="farmer">
            <AddProduct />
          </ProtectedRoute>
        }
      />
      <Route
        path="/farmer/products"
        element={
          <ProtectedRoute requiredRole="farmer">
            <MyProducts />
          </ProtectedRoute>
        }
      />
      <Route
        path="/farmer/incoming-contracts"
        element={
          <ProtectedRoute requiredRole="farmer">
            <FarmerIncomingContracts />
          </ProtectedRoute>
        }
      />
      <Route
        path="/farmer/status-guide"
        element={
          <ProtectedRoute requiredRole="farmer">
            <FarmerStatusGuide />
          </ProtectedRoute>
        }
      />
      <Route
        path="/farmer/negotiations"
        element={
          <ProtectedRoute requiredRole="farmer">
            <FarmerNegotiations />
          </ProtectedRoute>
        }
      />
      <Route
        path="/farmer/edit-product/:id"
        element={
          <ProtectedRoute requiredRole="farmer">
            <EditProduct />
          </ProtectedRoute>
        }
      />
      <Route
        path="/farmer/marketplace-orders"
        element={
          <ProtectedRoute requiredRole="farmer">
            <MarketplaceOrdersPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/farmer/orders"
        element={
          <ProtectedRoute requiredRole="farmer">
            <FarmerOrders />
          </ProtectedRoute>
        }
      />

      {/* Buyer Routes */}
      <Route
        path="/buyer/dashboard"
        element={
          <ProtectedRoute requiredRole="buyer">
            <BuyerDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/buyer/available-products"
        element={
          <ProtectedRoute requiredRole="buyer">
            <BuyerAvailableProducts />
          </ProtectedRoute>
        }
      />
      <Route
        path="/buyer/my-contracts"
        element={
          <ProtectedRoute requiredRole="buyer">
            <BuyerMyContracts />
          </ProtectedRoute>
        }
      />
      <Route
        path="/buyer/inventory"
        element={
          <ProtectedRoute requiredRole="buyer">
            <BuyerInventory />
          </ProtectedRoute>
        }
      />
      <Route
        path="/buyer/warehouse"
        element={
          <ProtectedRoute requiredRole="buyer">
            <BuyerWarehouse />
          </ProtectedRoute>
        }
      />
      <Route
        path="/buyer/warehouse/:id"
        element={
          <ProtectedRoute requiredRole="buyer">
            <WarehouseDetails />
          </ProtectedRoute>
        }
      />
      <Route
        path="/buyer/warehouse/edit/:id"
        element={
          <ProtectedRoute requiredRole="buyer">
            <EditWarehouse />
          </ProtectedRoute>
        }
      />
      <Route
        path="/buyer/orders"
        element={
          <ProtectedRoute requiredRole="buyer">
            <BuyerOrders />
          </ProtectedRoute>
        }
      />
      <Route
        path="/buyer/resale"
        element={
          <ProtectedRoute requiredRole="buyer">
            <BuyerResaleListings />
          </ProtectedRoute>
        }
      />

      <Route
        path="/buyer/resale/edit/:id"
        element={ 
          <ProtectedRoute requiredRole="buyer"> 
            <BuyerResaleEdit />
          </ProtectedRoute>
        }
      />

      <Route
        path="/buyer/resale-orders"
        element={
          <ProtectedRoute requiredRole="buyer">
            <BuyerIncomingResaleOrders />
          </ProtectedRoute>
        }
      />

      <Route
        path="/buyer/resale-orders/:id"
        element={
          <ProtectedRoute requiredRole="buyer">
            <BuyerResaleOrderDetails />
          </ProtectedRoute>
        }
      />

      {/* Consumer Protected Routes */}
      <Route
        path="/consumer/dashboard"
        element={
          <ProtectedRoute requiredRole="consumer">
            <ConsumerDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/consumer/profile"
        element={
          <ProtectedRoute requiredRole="consumer">
            <ConsumerProfile />
          </ProtectedRoute>
        }
      />

            {/* Admin Routes */}
         <Route
  path='/admin/dashboard'
  element={
    <ProtectedRoute requiredRole='admin'>
      <Dashboard />
    </ProtectedRoute>
  }
/>
<Route
  path='/admin/users'
  element={
    <ProtectedRoute requiredRole='admin'>
      <Users />
    </ProtectedRoute>
  }
/>

<Route
  path='/admin/users/:id'
  element={
    <ProtectedRoute requiredRole='admin'>
      <UserDetails />
    </ProtectedRoute>
  }
/>

    <Route
  path='/admin/products'
  element={
    <ProtectedRoute requiredRole='admin'>
      <Products />
    </ProtectedRoute>
  }
/>

<Route
  path='/admin/products/:id'
  element={
    <ProtectedRoute requiredRole='admin'>
      <AdminProductDetails />
    </ProtectedRoute>
  }
/>

<Route
  path='/admin/resale-listings'
  element={
    <ProtectedRoute requiredRole='admin'>
      <AdminResaleListings />
    </ProtectedRoute>
  }
/>

<Route
  path='/admin/contracts'
  element={
    <ProtectedRoute requiredRole='admin'>
      <Contracts />
    </ProtectedRoute>
  }
/>

<Route
  path='/admin/contracts/:id'
  element={
    <ProtectedRoute requiredRole='admin'>
      <ContractDetails />
    </ProtectedRoute>
  }
/>

<Route
  path='/admin/orders'
  element={
    <ProtectedRoute requiredRole='admin'>
      <Orders />
    </ProtectedRoute>
  }
/>

<Route
  path='/admin/orders/:id'
  element={
    <ProtectedRoute requiredRole='admin'>
      <OrderDetails />
    </ProtectedRoute>
  }
/>

<Route
  path='/admin/warehouse-inventory'
  element={
    <ProtectedRoute requiredRole='admin'>
      <WarehouseInventory />
    </ProtectedRoute>
  }
/>

<Route
  path='/admin/payments'
  element={
    <ProtectedRoute requiredRole='admin'>
      <Payments />
    </ProtectedRoute>
  }
/>

<Route
  path='/admin/payouts'
  element={
    <ProtectedRoute requiredRole='admin'>
      <Payouts />
    </ProtectedRoute>
  }
/>

<Route
  path='/admin/analytics'
  element={
    <ProtectedRoute requiredRole='admin'>
      <Analytics />
    </ProtectedRoute>
  }
/>




<Route
  path='/payment-account'
  element={
    <ProtectedRoute>
      <PaymentAccount />
    </ProtectedRoute>
  }
/>


<Route
  path='/request-payout'
  element={
    <ProtectedRoute>
      <RequestPayout />
    </ProtectedRoute>
  }
/>

    </Routes>
  );
};

export default AppRouter;