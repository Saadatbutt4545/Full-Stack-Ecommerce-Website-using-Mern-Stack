import React from "react";
import bannerImage from "../../assets/banner-image.jpg";

const Hero = () => {
  return (
    <section className="w-full h-[50vh] relative">
      <img
        src={bannerImage}
        alt=""
        className="object-cover w-full h-full object-top absolute z-10"
      />
      <div className="absolute z-20 px-4 py-6 lg:px-15 lg:py-20 space-y-4">
        <h3 className="text-2xl font-semibold">Best Deal Online</h3>
        <h1 className="text-5xl font-bold">New Collection</h1>
        <p className="text-2xl font-semibold">Up to 50% off</p>
        <button className="bg-black text-white px-8 py-3 mt-4 rounded-md hover:bg-gray-800 duration-300 transition-all cursor-pointer">
          Shop Now
        </button>
      </div>
    </section>
  );
};

export default Hero;
