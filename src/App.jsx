import React, { useEffect } from 'react';
import './App.css';
import Products from './components/products/Products';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Home from './components/home/Home';
import ChangePassword from "./components/ChangePassword";
import Navbar from './components/shared/Navbar';
import About from './components/About';
import Contact from './components/Contact';
import { Toaster } from 'react-hot-toast';
import Cart from './components/cart/Cart';
import LogIn from './components/auth/LogIn';
import PrivateRoute from './components/PrivateRoute';
import ForgotPassword from "./components/ForgotPassword";
import Register from './components/auth/Register';
import Checkout from './components/checkout/Checkout';
import PaymentConfirmation from './components/checkout/PaymentConfirmation';
import AdminLayout from './components/admin/AdminLayout';
import Dashboard from './components/admin/dashboard/Dashboard';
import AdminProducts from './components/admin/products/AdminProducts';
import Sellers from './components/admin/sellers/Sellers';
import Category from './components/admin/categories/Category';
import Orders from './components/admin/orders/Orders';
import Footer from './components/shared/Footer';
import TermsAndConditions from './components/legal/TermsAndConditions';
import PrivacyPolicy from './components/legal/PrivacyPolicy';
import ReturnPolicy from './components/legal/ReturnPolicy';
import CustomerSupport from './components/legal/CustomerSupport';
import ChatBot from './components/shared/ChatBot';

const ScrollToTop = () => {
    const { pathname } = useLocation();
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);
    return null;
};

function App() {
  return (
    <React.Fragment>
      <Router>
        <ScrollToTop />
        <Navbar />
        <Routes>
          {/* Public Storefront & Legal Routes */}
          <Route path='/' element={<Home />} />
          <Route path='/products' element={<Products />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
            <Route path="/profile/change-password" element={<ChangePassword/>} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/terms' element={<TermsAndConditions />} />
          <Route path='/privacy-policy' element={<PrivacyPolicy />} />
          <Route path='/return-policy' element={<ReturnPolicy />} />
          <Route path='/customer-support' element={<CustomerSupport />} />

          {/* Authenticated User Routes */}
          <Route path='/' element={<PrivateRoute />}>
            <Route path='/checkout' element={<Checkout />} />
            <Route path='/order-confirm' element={<PaymentConfirmation />} />
          </Route>

          {/* Guest-Only Auth Routes */}
          <Route path='/' element={<PrivateRoute publicPage />}>
            <Route path='/login' element={<LogIn />} />
            <Route path='/register' element={<Register />} />
          </Route>
<Route path="/forgot-password" element={<ForgotPassword/>} />
          {/* Admin & Seller Dashboard Routes */}
          <Route path='/' element={<PrivateRoute adminOnly />}>
            <Route path='/admin' element={<AdminLayout />}>
              <Route path='' element={<Dashboard />} />
              <Route path='products' element={<AdminProducts />} />
              <Route path='sellers' element={<Sellers />} />
              <Route path='orders' element={<Orders />} />
              <Route path='categories' element={<Category />} />
            </Route>
          </Route>
        </Routes>

        <Footer />
        <ChatBot />
      </Router>

      <Toaster position='bottom-center' />
    </React.Fragment>
  );
}

export default App;
