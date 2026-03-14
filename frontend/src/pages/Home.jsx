// rafce
import React from "react";
import ContentCarousel from "../components/home/ContentCarousel";
import BestSeller from "../components/home/BestSeller";
import NewProduct from "../components/home/NewProduct";

const Home = () => {
  // Home page showcases key product sections handled by reusable home components.
  return (
    <div>

      <p className="text-2xl text-center my-4 font-bold">BEST SELL PRODUCT</p>
      <div className="bg-gray-300">
        <BestSeller />
      </div>
      <p className="text-2xl text-center my-4 font-bold">NEW PRODUCTS</p>
      <div className="bg-orange-200">
        <NewProduct />
      </div>



    </div>
  );
};

export default Home;
