import React from "react";
import Topbar from "../../common/Topbar";
import HeroSection from "../HeroSection";
import ThreeSuits from "../ThreeSuits";
import HomeCarousel from "../HomeCarousel";
import InspiredSection from "../InspiredSection";
import Newsettler from "../Newsettler";

const Home = () => {
  return (
    <div>
      <HeroSection />
      <ThreeSuits />
      <hr className="text-gray" />
      <HomeCarousel />
      <hr className="text-gray" />
      <InspiredSection />
      <hr className="text-gray" />
      <Newsettler />

      <hr className="text-gray" />
    </div>
  );
};

export default Home;
