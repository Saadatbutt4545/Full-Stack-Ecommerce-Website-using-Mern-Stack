import React from "react";
import { Link } from "react-router-dom";

const ProductCard = ({ data }) => {
  return (
    <Link
      to={`/product/${data._id}`}
      className="w-full sm:w-[300px] lg:w-[350px] shadow-md hover:shadow-lg cursor-pointer transition-all duration-300 rounded-md px-6 py-4"
    >
      <img
        src={data.image}
        className="object-cover w-full h-[350px] object-center rounded-md"
        alt=""
      />
      <div className="space-y-2 mt-4">
        <h3 className="text-lg">{data.title}</h3>
        <p className="text-md font-semibold">${data.price}</p>
      </div>
    </Link>
  );
};

export default ProductCard;
