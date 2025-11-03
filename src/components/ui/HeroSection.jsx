import React from "react";
import Navbar from "../common/Navbar";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section
      className="h-[115vh] w-full flex flex-col"
      style={{
        backgroundImage: `url("https://baroque.pk/cdn/shop/files/eid_banner.jpg?v=1747221968&width=1400")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        padding: "30px 0px",
      }}
    >
      <div className="flex-grow flex flrx-col gap-4 justify-center items-end  pb-26">
        <button className="text-white bg-black  py-3 px-10  hover:bg-transparent hover:border-1 hover:border-black hover:text-black">
          <Link to="/dashboard">Dashboard</Link>
        </button>
        <button className="text-white bg-black  py-3 px-10  hover:bg-transparent hover:border-1 hover:border-black hover:text-black">
          <Link to="/unstitched">Shop Now</Link>
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
