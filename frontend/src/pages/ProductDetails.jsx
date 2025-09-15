import React, { useEffect, useState } from "react";
import BreadCrumb from "../components/_components/BreadCrumb";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, removeFromCart } from "../store/cartSlice";

const ProductDetails = () => {
  const [data, setData] = useState({});

  const dispatch = useDispatch();
  const { cartItems } = useSelector((state) => state.cart);
  console.log(cartItems);
  const { id } = useParams();

  useEffect(() => {
    const fetchData = async () => {
      const apiResponse = await fetch(
        `http://localhost:3000/api/product/fetch-product/${id}`
      );
      const result = await apiResponse.json();
      if (result.success) {
        setData(result.product);
      }
    };
    fetchData();
  }, []);

  const handleAddToCart = () => {
    dispatch(addToCart({ ...data, quantity: 1 }));
  };

  const handleRemoveFromCart = () => {
    dispatch(removeFromCart(data.id));
  };

  return (
    <section className="container mx-auto px-4 py-6">
      <BreadCrumb data={data} />
      <div className="flex flex-col lg:flex-row gap-10">
        {/* Product Images */}
        <div className="w-full lg:w-1/2 flex flex-col md:flex-row gap-5">
          <div className="flex md:flex-col gap-4">
            {[...Array(3)].map((_, index) => (
              <div
                key={index}
                className="shadow-md cursor-pointer hover:shadow-lg transition-all duration-300 px-6 py-4"
              >
                <img src={data.image} alt="" className="w-20 md:w-[100px]" />
              </div>
            ))}
          </div>
          <div className="w-full flex justify-center">
            <img
              src={data.image}
              alt=""
              className="object-cover w-full max-w-[400px] lg:h-[100%]"
            />
          </div>
        </div>

        {/* Product Details */}
        <div className="w-full lg:w-1/2 space-y-6">
          <div>
            <h3 className="text-2xl md:text-4xl font-semibold leading-tight">
              {data.title}
            </h3>
            <h4 className="font-medium text-lg md:text-xl text-[#FBA931]">
              ${data.price}
            </h4>
          </div>
          <p className="text-neutral-700 text-sm md:text-lg">
            {data.description}
          </p>
          <div className="flex flex-col gap-3">
            <h3 className="text-lg md:text-xl font-semibold">Select Size</h3>
            <div className="flex gap-3 md:gap-5 flex-wrap">
              {["S", "M", "L", "XL"].map((size) => (
                <div
                  key={size}
                  className="px-4 py-2 md:px-5 md:py-3 border border-[#ccc] rounded-sm hover:bg-neutral-700 hover:text-white transition-all duration-300 cursor-pointer"
                >
                  <span>{size}</span>
                </div>
              ))}
            </div>
          </div>
          {cartItems.find((item) => item.id === data.id) ? (
            <button
              className="bg-[#FBA931]/80 text-white px-6 py-2 md:px-8 md:py-3 rounded-md cursor-pointer hover:bg-[#FBA931] transition-all duration-300 w-full md:w-auto"
              onClick={handleRemoveFromCart}
            >
              Remove From Cart
            </button>
          ) : (
            <button
              onClick={handleAddToCart}
              className="bg-[#FBA931] text-white px-6 py-2 md:px-8 md:py-3 rounded-md cursor-pointer hover:bg-[#FBA931]/90 transition-all duration-300 w-full md:w-auto"
            >
              Add to Cart
            </button>
          )}

          <h3 className="text-sm md:text-md">
            <span className="font-semibold">Category:</span> {data.category}
          </h3>
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;
