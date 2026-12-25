
import { Routes, Route } from "react-router-dom";

import SiteLayout from "./layouts/SiteLayout";

import Home from "./pages/Home";
import Category from "./pages/Category";
import ProductListing from "./pages/ProductListing";
import ProductDetails from "./pages/ProductDetails";
import GiftShop from "./pages/GiftShop";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Login from "./pages/Login";
import Account from "./pages/Account";
import Orders from "./pages/Orders";
import OrderTracking from "./pages/OrderTracking";
import Wishlist from "./pages/Wishlist";
import ShopPage from "./pages/ShopPage";
import NotFound from "./pages/NotFound";
import OrderSummary from "./pages/OrderSummary";

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Shop Page */}
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/shop/:category" element={<ShopPage />} />

        {/* Categories */}
        <Route path="/category/:slug" element={<Category />} />

        {/* Products */}
        <Route path="/products" element={<ProductListing />} />
        <Route path="/product/:slug" element={<ProductDetails />} />

        {/* Gifts */}
        <Route path="/gifts" element={<GiftShop />} />

        {/* Cart & Checkout */}
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />

        {/* Authentication & Account */}
        <Route path="/login" element={<Login />} />
        <Route path="/account" element={<Account />} />

        {/* Orders */}
        <Route path="/orders" element={<Orders />} />
        <Route path="/track-order" element={<OrderTracking />} />

        {/* Wishlist */}
        <Route path="/wishlist" element={<Wishlist />} />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
        <Route path="/payment" element={<OrderSummary />} />
        
      </Route>
    </Routes>
  );
}
