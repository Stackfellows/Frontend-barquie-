import React from "react";
import { Link } from "react-router-dom";

const suits = [
  {
    image:
      "https://baroque.pk/cdn/shop/files/02_Banner283.jpg?v=1747387737&width=600",
    title: "READY TO WEAR",
  },
  {
    image:
      "https://baroque.pk/cdn/shop/files/02_Banner284.jpg?v=1747387760&width=600",
    title: "ESSENTIALS",
  },
  {
    image:
      "https://baroque.pk/cdn/shop/files/02_Banner191_06b2ba23-0aaa-4939-90c5-bd98ee770888.jpg?v=1747387856&width=500",
    title: "CHANTELLE",
  },
];

const ThreeSuits = () => {
  return (
    <div className="bg-white py-26 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {suits.map((suit, index) => (
          <div key={index} className="text-center">
            <img
              src={suit.image}
              alt={suit.title}
              className="w-full object-cover mb-4"
            />
            <h3 className="text-xl font-serif tracking-widest text-black mb-10">
              {suit.title}
            </h3>
            <Link
              to="/unstitched"
              className=" bg-black text-white px-8 py-3 text-sm hover:bg-transparent hover:border-2 hover:border-black hover:text-black transition"
            >
              SHOP NOW
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ThreeSuits;
