import React, { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import AdminLogin from "./pages/AdminLogin";
import CartPage from "./pages/CartPage";
import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";
import ProductEditForm from "./pages/ProductEditForm";
import ProductForm from "./pages/ProductForm";
import ProductList from "./pages/ProductList";
import Shop from "./pages/Shop";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";

const App = () => {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const apiResponse = await fetch(
          "http://localhost:3000/api/product/fetch-products"
        );
        const result = await apiResponse.json();
        if (result.success) {
          setProducts(result.products);
        }
      } catch (error) {
        console.log(error);
      }
    };
    fetchProducts();
  }, []);
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home products={products} />} />
        <Route path="/shop/:page" element={<Shop products={products} />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<SignIn />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<ProductList />} />
        <Route path="/admin/product-create" element={<ProductForm />} />
        <Route path="/admin/product-edit/:id" element={<ProductEditForm />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
