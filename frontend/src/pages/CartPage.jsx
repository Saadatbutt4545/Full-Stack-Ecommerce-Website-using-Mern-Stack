import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  clearCart,
  removeFromCart,
  incrementQuantity,
  decrementQuantity,
} from "../store/cartSlice";

const CartPage = () => {
  const { cartItems } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleRemoveFromCart = (id) => () => {
    dispatch(removeFromCart(id));
  };

  const handleClearCart = () => {
    dispatch(clearCart());
  };

  const handleIncrementQuantity = (index, id) => {
    dispatch(incrementQuantity({ index, id }));
  };

  const handleDecrementQuantity = (index, id) => {
    dispatch(decrementQuantity({ index, id }));
  };

  return (
    <section className="container mx-auto px-4 py-6">
      <h2 className="text-3xl font-semibold mb-6">Shopping Cart</h2>
      {cartItems.length > 0 ? (
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Cart Items */}
          <div className="w-full lg:w-2/3 bg-white shadow-md rounded-lg p-4">
            {cartItems.map((item, index) => (
              <div
                key={item.id}
                className="flex flex-col md:flex-row items-center justify-between gap-4 border-b pb-4 mb-4"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-24 h-24 object-cover rounded-md"
                />
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="text-gray-600">${item.price.toFixed(2)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleDecrementQuantity(index, item.id)}
                    className="px-3 py-1 border rounded-md"
                  >
                    -
                  </button>
                  <span className="px-4 py-1 border bg-gray-100 rounded-md">
                    {item.quantity}
                  </span>
                  <button
                    className="px-3 py-1 border rounded-md"
                    onClick={() => handleIncrementQuantity(index, item.id)}
                  >
                    +
                  </button>
                </div>
                <button
                  onClick={handleRemoveFromCart(item.id)}
                  className="text-red-500 hover:text-red-700 cursor-pointer"
                >
                  Remove
                </button>
              </div>
            ))}
            <div>
              <button
                className="mt-6 w-full bg-[#FBA931] text-white py-3 rounded-md hover:bg-[#FBA931]/90 transition-all duration-300 cursor-pointer"
                onClick={handleClearCart}
              >
                Clear Cart
              </button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="w-full lg:w-1/3 bg-white shadow-md rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-4">Order Summary</h3>
            <div className="flex justify-between mb-2">
              <span>Subtotal:</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between mb-4">
              <span>Shipping:</span>
              <span>Free</span>
            </div>
            <hr className="mb-4" />
            <div className="flex justify-between font-semibold text-lg">
              <span>Total:</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <button className="mt-6 w-full bg-[#FBA931] text-white py-3 rounded-md hover:bg-[#FBA931]/90 transition-all duration-300">
              Proceed to Checkout
            </button>
            <Link
              to="/products"
              className="block text-center mt-4 text-blue-500 hover:underline"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      ) : (
        <div className="text-center py-10">
          <h3 className="text-2xl font-semibold mb-4">Your cart is empty</h3>
          <Link to="/" className="text-blue-500 hover:underline">
            Browse Products
          </Link>
        </div>
      )}
    </section>
  );
};

export default CartPage;
