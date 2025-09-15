import React, { useEffect, useState } from "react";
import Hero from "../components/Home/Hero";
import PopularMan from "../components/Home/PopularMan";
import PopularWomen from "../components/Home/PopularWoman";
import NewCollection from "../components/Home/NewCollection";
import CTA from "../components/Home/CTA";
import { Newsletter } from "../components/Home/Newsletter";
import Footer from "../components/Home/Footer";

const Home = ({ products }) => {
  return (
    <>
      <Hero />
      <PopularMan products={products} />
      <PopularWomen products={products} />
      <CTA />
      <NewCollection products={products} />
      <Newsletter />
      <Footer />
    </>
  );
};

export default Home;
