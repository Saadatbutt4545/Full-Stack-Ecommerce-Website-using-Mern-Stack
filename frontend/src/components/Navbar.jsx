import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MdShoppingCart, MdMenu, MdClose } from "react-icons/md";
import { useSelector, useDispatch } from "react-redux";
import { authSignOut } from "../store/authSlice";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useDispatch();

  const { cartItems } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);
  const navigate =useNavigate()

  const handleLogout = async () => {
    const apiResponse = await fetch("http://localhost:3000/api/user/signout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
    });
    const result = await apiResponse.json();
    if (result.success) {
      dispatch(authSignOut());
      navigate("/")
    }
      dispatch(authSignOut());
      navigate("/")
  };

  return (
    <header className="h-[10vh] w-full bg-white shadow-md z-30">
      <nav className="container mx-auto px-4 flex items-center justify-between h-full">
        {/* Left Section */}
        <div className="flex items-center gap-4">
          <button onClick={() => setIsOpen(true)} className="lg:hidden">
            <MdMenu size={32} />
          </button>
          <Link to="/" className="text-3xl font-semibold">
            SA COLLECTION
          </Link>
        </div>

        {/* Sidebar Menu */}
        <div
          className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 z-50 ${
            isOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <button onClick={() => setIsOpen(false)} className="p-4">
            <MdClose size={32} />
          </button>
          <ul className="flex flex-col items-start p-6 space-y-4 font-medium text-lg">
            <li>
              <Link to="/" onClick={() => setIsOpen(false)}>
                Shop
              </Link>
            </li>
            <li>
              <Link to="/shop/men" onClick={() => setIsOpen(false)}>
                Men
              </Link>
            </li>
            <li>
              <Link to="/shop/women" onClick={() => setIsOpen(false)}>
                Women
              </Link>
            </li>
            <li>
              <Link to="/shop/kid" onClick={() => setIsOpen(false)}>
                Kids
              </Link>
            </li>
            {user && user.admin ? (
              <li>
                <Link
                  to="/admin/dashboard"
                  className="border px-6 py-2 rounded-sm"
                >
                  Admin Panel
                </Link>
              </li>
            ) : null}
            {user ? (
              <li>
                <button
                  onClick={handleLogout}
                  className="border px-6 py-2 rounded-sm"
                >
                  Logout
                </button>
              </li>
            ) : (
              <li>
                <Link to="/login" className="border px-6 py-2 rounded-sm">
                  Login
                </Link>
              </li>
            )}
          </ul>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-8 font-medium text-lg">
          <li>
            <Link to="/">Shop</Link>
          </li>
          <li>
            <Link to="/shop/men">Men</Link>
          </li>
          <li>
            <Link to="/shop/women">Women</Link>
          </li>
          <li>
            <Link to="/shop/kid">Kids</Link>
          </li>
        </ul>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          {user && user.admin && (
            <Link
              to="/admin/dashboard"
              className="border px-6 py-2 rounded-full"
            >
              Admin Panel
            </Link>
          )}
          {user ? (
            <button
              onClick={handleLogout}
              className="border px-6 py-2 rounded-full"
            >
              Logout
            </button>
          ) : (
            <Link to="/login" className="border px-6 py-2 rounded-full">
              Login
            </Link>
          )}
          <Link to="/cart" className="relative">
            <MdShoppingCart size={28} />
            <span className="bg-red-500 text-white absolute -top-2 -right-2 rounded-full px-2 text-sm">
              {cartItems.length}
            </span>
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
