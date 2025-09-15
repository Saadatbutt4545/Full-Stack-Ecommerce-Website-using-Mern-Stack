import React from "react";
import { IoIosMail } from "react-icons/io";

export const Newsletter = () => {
  return (
    <section className="bg-[#FBA931]/90 text-white py-6 px-4 w-full">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center text-black gap-2 text-center md:text-left">
          <IoIosMail size={32} />
          <span className="text-lg md:text-2xl font-medium">
            Sign up for our newsletter
          </span>
        </div>
        <div className="flex bg-white h-12 w-full md:w-[450px] rounded-md overflow-hidden shadow-md">
          <input
            type="email"
            placeholder="Enter your email"
            className="h-full w-full bg-transparent px-4 focus:outline-none text-black"
          />
          <button className="bg-neutral-700 text-white h-full px-4 hover:bg-neutral-800 transition">
            Subscribe
          </button>
        </div>
      </div>
    </section>
  );
};
