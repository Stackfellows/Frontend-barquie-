import React from "react";
import { Clock, Ruler, Truck, MessageCircleMore } from "lucide-react";

const NewsettlerPoints = () => {
  const items = [
    {
      icon: <Clock size={32} />,
      title: "Priority Stitching",
      text: "Receive your stitched orders more quickly in a timeline of 2 weeks",
    },
    {
      icon: <Ruler size={32} />,
      title: "Custom Size",
      text: "Get your outfit tailored to perfection as per your desired measurements",
    },
    {
      icon: <Truck size={32} />,
      title: "Free Shipping",
      text: "We provide free shipping all across Pakistan on all of our orders",
    },
    {
      icon: <MessageCircleMore size={32} />,
      title: "Order Exchange",
      text: (
        <>
          For a hassle free exchange service, fill out the{" "}
          <a href="#" className="underline">
            exchange form
          </a>
        </>
      ),
    },
  ];

  return (
    <div className="w-[90%] mx-auto pt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 text-center">
      {items.map((item, index) => (
        <div key={index} className="space-y-3">
          <div className="flex justify-center">{item.icon}</div>
          <h3 className="uppercase font-semibold tracking-wide">
            {item.title}
          </h3>
          <p className="text-sm text-gray-700">{item.text}</p>
        </div>
      ))}
    </div>
  );
};

export default NewsettlerPoints;
