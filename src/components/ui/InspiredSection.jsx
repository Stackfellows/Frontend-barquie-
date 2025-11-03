import React from "react";

const InspiredSection = () => {
  return (
    <div className="py-26">
      <h1 className="text-center text-4xl mb-10">BE INSPIRED</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-[90%] mx-auto">
        <div className="video-card relative">
          <video
            src="https://baroque.pk/cdn/shop/videos/c/vp/6ddb5d3f96a642bca901f10de28467a4/6ddb5d3f96a642bca901f10de28467a4.HD-720p-2.1Mbps-46806847.mp4?v=0"
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-auto object-cover"
          ></video>
          <button className="absolute  left-28 bottom-20 px-8 py-3 bg-black text-white">
            CLIENT LOVE
          </button>
        </div>
        <div className="video-card relative">
          <video
            src="https://baroque.pk/cdn/shop/videos/c/vp/a0a708548b7f4ede882d25bdeea9d6a0/a0a708548b7f4ede882d25bdeea9d6a0.HD-1080p-7.2Mbps-46806773.mp4?v=0"
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-auto object-cover"
          ></video>
          <button className="absolute  left-28 bottom-20 px-8 py-3 bg-black text-white">
            CELEBRITY STYLE
          </button>
        </div>
        <div className="video-card relative">
          <video
            src="https://baroque.pk/cdn/shop/videos/c/vp/11900b6a94624114b2528610d84c51b1/11900b6a94624114b2528610d84c51b1.HD-1080p-3.3Mbps-46806725.mp4?v=0"
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-auto object-cover"
          ></video>
          <button className="absolute  left-28 bottom-20 px-8 py-3 bg-black text-white">
            STYLE SPOTTED
          </button>
        </div>
      </div>
    </div>
  );
};

export default InspiredSection;
