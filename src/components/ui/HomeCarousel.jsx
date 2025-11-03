import React from "react";

const HomeCarousel = () => {
  return (
    <div className="w-[85%] mx-auto bg-white py-20">
      <h1 className="underline text-center text-4xl mb-10">SHOP THE LOOK</h1>
      <div className="carousel w-full">
        <div id="slide1" className="carousel-item relative w-full">
          <div className="grid grid-cols-1 md:grid-cols-[55%_40%] gap-4 w-full items-center px-4 md:px-10 py-8">
            <div className="p-10">
              <img
                src="https://baroque.pk/cdn/shop/files/Shop_The_Look104.jpg?v=1747388296&width=700"
                alt="Main"
                className="w-full h-auto object-cover"
              />
            </div>

            <div className="flex flex-col items-center justify-center text-center space-y-4">
              <img
                src="https://baroque.pk/cdn/shop/files/78_bbcef0c2-dd88-4e8e-9ad0-5f0a96e83034.jpg?v=1747132807&width=500"
                alt="Product"
                className="w-[280px] h-auto object-cover"
              />
              <div className="space-y-1">
                <p className="text-sm tracking-wide text-gray-700">
                  EMBROIDERED PRINTED LAWN
                </p>
                <p className="text-sm tracking-wide text-gray-700">UF-4170</p>
                <p className="text-lg font-semibold">PKR 8,950.00</p>
              </div>
              <button className="px-6 py-2 bg-black text-white text-sm uppercase tracking-wider">
                View Product
              </button>
            </div>
          </div>

          <div className="absolute left-5 right-5 top-1/2 -translate-y-1/2 flex justify-between">
            <a
              href="#slide3"
              className="btn btn-circle bg-white text-black border-none shadow"
            >
              ❮
            </a>
            <a
              href="#slide2"
              className="btn btn-circle bg-white text-black border-none shadow"
            >
              ❯
            </a>
          </div>
        </div>

        <div id="slide2" className="carousel-item relative w-full">
          <div className="grid grid-cols-1 md:grid-cols-[55%_40%] gap-4 w-full items-center px-4 md:px-10 py-8">
            <div className="p-10">
              <img
                src="https://baroque.pk/cdn/shop/files/Shop_The_Look105.jpg?v=1747388296&width=700"
                alt="Main"
                className="w-full h-auto object-cover"
              />
            </div>

            <div className="flex flex-col items-center justify-center text-center space-y-4">
              <img
                src="https://baroque.pk/cdn/shop/files/51_31212c79-476e-4246-9e40-c0c4779ff929.jpg?v=1747132628&width=500"
                alt="Product"
                className="w-[280px] h-auto object-cover"
              />
              <div className="space-y-1">
                <p className="text-sm tracking-wide text-gray-700">
                  EMBROIDERED PRINTED LAWN
                </p>
                <p className="text-sm tracking-wide text-gray-700">UF-4167</p>
                <p className="text-lg font-semibold">PKR 9,950.00</p>
              </div>
              <button className="px-6 py-2 bg-black text-white text-sm uppercase tracking-wider">
                View Product
              </button>
            </div>
          </div>

          <div className="absolute left-5 right-5 top-1/2 -translate-y-1/2 flex justify-between">
            <a
              href="#slide1"
              className="btn btn-circle bg-white text-black border-none shadow"
            >
              ❮
            </a>
            <a
              href="#slide3"
              className="btn btn-circle bg-white text-black border-none shadow"
            >
              ❯
            </a>
          </div>
        </div>

        <div id="slide3" className="carousel-item relative w-full">
          <div className="grid grid-cols-1 md:grid-cols-[55%_40%] gap-4 w-full items-center px-4 md:px-10 py-8">
            <div className="p-10">
              <img
                src="https://baroque.pk/cdn/shop/files/Shop_The_Look106.jpg?v=1747388296&width=700"
                alt="Main"
                className="w-full h-auto object-cover"
              />
            </div>

            <div className="flex flex-col items-center justify-center text-center space-y-4">
              <img
                src="https://baroque.pk/cdn/shop/files/60_be2aefae-4a24-47f4-9f2f-0181fa40cf47.jpg?v=1739358018&width=500"
                alt="Product"
                className="w-[280px] h-auto object-cover"
              />
              <div className="space-y-1">
                <p className="text-sm tracking-wide text-gray-700">
                  EMBROIDERED PRINTED LAWN
                </p>
                <p className="text-sm tracking-wide text-gray-700">PR-1068</p>
                <p className="text-lg font-semibold">PKR 7,450.00</p>
              </div>
              <button className="px-6 py-2 bg-black text-white text-sm uppercase tracking-wider">
                View Product
              </button>
            </div>
          </div>

          <div className="absolute left-5 right-5 top-1/2 -translate-y-1/2 flex justify-between">
            <a
              href="#slide2"
              className="btn btn-circle bg-white text-black border-none shadow"
            >
              ❮
            </a>
            <a
              href="#slide1"
              className="btn btn-circle bg-white text-black border-none shadow"
            >
              ❯
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeCarousel;
