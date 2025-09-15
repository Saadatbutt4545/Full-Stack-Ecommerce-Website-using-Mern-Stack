import React from "react";
import { useParams } from "react-router-dom";
import kidsBannerImage from "../assets/kids-banner-image.jpg";
import menBannerImage from "../assets/men-banner-image.jpg";
import womneBannerImage from "../assets/women-banner-image.jpg";
import ProductCard from "../components/_components/ProductCard";
import Footer from "../components/Home/Footer";

const Shop = ({ products: popularProducts }) => {
  const { page } = useParams();
  return (
    <>
      <section className="container mx-auto px-4">
        <div className="h-[40vh] my-12 relative">
          <img
            src={
              page === "women"
                ? womneBannerImage
                : page === "kids"
                ? kidsBannerImage
                : menBannerImage
            }
            alt="men-banner-image"
            className="rounded-md object-cover h-full w-full object-top absolute z-10"
          />
          <div className="absolute z-20 px-4 py-6 lg:px-15 lg:py-20 space-y-4">
            <h3 className="text-2xl font-semibold">FLAT 50% OFF</h3>
            <h1 className="text-5xl font-bold">ON NEW ARRIVALS</h1>
            <button className="bg-black text-white px-8 py-3 mt-4 rounded-md hover:bg-gray-800 duration-300 transition-all cursor-pointer">
              Explore Now
            </button>
          </div>
        </div>
        <h3 className="text-lg">
          <span className="font-semibold">
            Showing 1 -{" "}
            {
              popularProducts.filter(
                (product) =>
                  product.category.toLowerCase() === page.toLowerCase()
              ).length
            }{" "}
            out
          </span>{" "}
          of{" "}
          {
            popularProducts.filter(
              (product) => product.category.toLowerCase() === page.toLowerCase()
            ).length
          }{" "}
          Products
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 my-8 gap-8 place-items-center">
          {popularProducts &&
            popularProducts.length > 0 &&
            popularProducts
              .filter(
                (product) =>
                  product.category.toLowerCase() === page.toLowerCase()
              )
              .map((product) => (
                <ProductCard key={product.id} data={product} />
              ))}
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Shop;
