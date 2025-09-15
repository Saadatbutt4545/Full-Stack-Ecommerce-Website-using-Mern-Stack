import React from "react";
import ProductCard from "../_components/ProductCard";

const PopularWomen = ({ products: popularProducts }) => {
  return (
    <section className="container px-4 mx-auto mt-20">
      <div className="flex flex-col items-center gap-2">
        <h3 className="text-4xl font-semibold text-center">POPULAR IN WOMEN</h3>
        <div className="w-[150px] h-2 bg-black rounded-md" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 my-8 gap-8 place-items-center">
        {popularProducts &&
          popularProducts.length > 0 &&
          popularProducts
            .filter((product) => product.category.toLowerCase() === "women")
            .map((product) => <ProductCard key={product.id} data={product} />)}
      </div>
    </section>
  );
};

export default PopularWomen;
