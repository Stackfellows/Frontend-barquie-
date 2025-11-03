import { useState, useEffect } from "react";

export default function AnnouncementBar() {
  const messages = [
    "FOR INTERNATIONAL WEBSITE VISIT WWW.BAROQUE.COM.PK",
    "CLICK HERE FOR : DISPATCH TIMELINE",
    "Last date to place your order and receive it before Eid is 30th May. (Excluding stitched category)",
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % messages.length);
    }, 4000); 
    return () => clearInterval(interval);
  }, []);

  return (
    <div className=" bg-black sticky top-0  z-50 text-white h-9 flex items-center justify-center overflow-hidden">
      <div className="transition-all  duration-500" key={current}>
        {messages[current]}
      </div>
    </div>
  );
}