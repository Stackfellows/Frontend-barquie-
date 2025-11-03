import React from "react";
import NewsettlerPoints from "./NewsettlerPoints";

const Newsettler = () => {
  return (
    <div className="py-26">
      <p className="text-center mb-4">SUBSCRIBE FOR NEWSETTLER</p>
      <div className="grid col-1 md:grid-cols-2 w-[50%] mx-auto gap-4">
        <input
          type="text"
          placeholder="Email"
          className="border-1 border-gray-400 p-3"
        />
        <button className="py-3 bg-black text-white hover:bg-transparent hover:border-1 hover:border-black hover:text-black">
          SUBSCRIBE
        </button>
      </div>
      <NewsettlerPoints />
    </div>
  );
};

export default Newsettler;
