import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Category from "./pages/Category";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import CheckoutPage from "./pages/CheckoutPage";
import OrderConfirmedPage from "./pages/OrderConfirmedPage";
import MyOrdersPage from "./pages/MyOrdersPage";
import OrderConfirmation from "./pages/OrderConfirmation";
import PackageTracking from "./pages/PackageTracking";
import RequestReturn from "./pages/RequestReturn";
import ReturnSuccess from "./pages/ReturnSuccess";
import LoginPage from "./auth/LoginPage";
import SignUpPage from "./auth/SignUpPage";
import ResetPasswordPage from "./auth/ResetPasswordPage";
import CreateNewPasswordPage from "./auth/CreateNewPasswordPage";

function App() {
  return (
    <Routes>
      {/* HOME */}
      <Route path="/" element={<Home />} />

      {/* CATALOG PAGES */}
      
      <Route path="/men" element={<Category type="men" />} />
      <Route path="/women" element={<Category type="women" />} />
      <Route path="/kids" element={<Category type="kids" />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/checkout" element={<CheckoutPage />} />
      <Route path="/orderconfirmedpage" element={<OrderConfirmedPage />} />
      <Route path="/myorderpage" element={<MyOrdersPage />} />
      <Route path="/orderconfirmation" element={<OrderConfirmation />} />
      <Route path="/packagetracking" element={<PackageTracking />} />
       <Route path="/RequestReturn" element={<RequestReturn />} />
       <Route path="/returnsuccess" element={<ReturnSuccess />} />
        <Route path="/loginpage" element={<LoginPage />} />
         <Route path="/signuppage" element={<SignUpPage />} />
         <Route path="/resetpassword" element={<ResetPasswordPage />} />
         <Route path="/createnewpassword" element={<CreateNewPasswordPage />} />

      {/* PRODUCT DETAILS */}
      <Route path="/product/:id" element={<ProductDetails />} />
    </Routes>
  );
}

export default App;
