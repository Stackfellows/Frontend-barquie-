import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import "./index.css";
import Home from "./components/ui/pages/Home";
import Footer from "./components/common/Footer";
import AllUnstitched from "./components/ui/pages/AllUnstitched";
import OrderForm from "./components/ui/pages/OrderForm";
import Login from "./components/ui/pages/Login";
import OrderPlaced from "./components/ui/pages/OrderPlaced";
import Privacy from "./components/ui/pages/Privacy";
import Navs from "./components/ui/Navs";
import ProductDetail from "./components/ui/pages/ProductDetail";
import AdminDashboard from "./components/ui/pages/AdminDashboard";
import AddProduct from "./components/ui/pages/AddProduct";
import EditProduct from "./components/ui/pages/EditProduct";
import Cart from "./components/ui/pages/Cart";
// import Register from "./components/ui/pages/Register";

function AppContent() {
  const location = useLocation();

  const hiddenRoutes = ["/login","/registration", "/order-placed", "/order-form", "/dashboard","/edit-product","/add-product","/cart"];
  const shouldShowNavs = !hiddenRoutes.includes(location.pathname);
  const shouldShowFooter = !hiddenRoutes.includes(location.pathname); 

  return (
    <>
      {shouldShowNavs && <Navs />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/unstitched" element={<AllUnstitched />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/order-form" element={<OrderForm />} />
        {/* <Route path="/registration" element={<Register />} /> */}
        <Route path="/login" element={<Login />} />
        <Route path="/order-placed" element={<OrderPlaced />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/dashboard" element={<AdminDashboard />} />
        <Route path="/add-product" element={<AddProduct />} />
        <Route path="/edit-product/:id" element={<EditProduct />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
            {shouldShowFooter && <Footer />} 

    </>
  );
}

export default AppContent;
