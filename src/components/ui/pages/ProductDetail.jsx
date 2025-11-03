import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { addToCart } from "../../../utils/cart"; // Adjust the path as needed


import axios from "axios";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState({});
  const navigate = useNavigate();
  const [count, setCount] = useState(1);
  const [count1, setCount1] = useState(1);

  useEffect(() => {
    async function fetchProduct() {
      const response = await axios.get(`http://localhost:5000/product/${id}`);
      setProduct(response.data);
    }

    fetchProduct();
  }, [id]);

  const handleDecrement = () => {
    if (count > 1) {
      setCount(count - 1);
    }
  };
  const handleDecrement1 = () => {
    if (count > 1) {
      setCount(count - 1);
    }
  };


  const handleAddToCart = () => {
    const cartItem = {
      id: product._id, // or product.id depending on your DB
      title: product.title,
      price: product.price,
      image: product.images?.[0],
      size: product.size,
      type: product.type,
      sku: product.sku,
      color: product.color,
    };
    addToCart(cartItem, count);
    navigate("/cart");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-10 gap-6 px-4 py-16 container mx-auto">
      <div className="lg:col-span-6 space-y-4">
        {product?.images?.map((item) => {
          console.log("item", item);
          return (
            <img
              src={`${item}`}
              alt="product"
              className="w-full max-w-full h-auto  object-contain"
            />
          );
        })}
      </div>

      <div className="lg:col-span-4">
        <div className="sticky top-20 space-y-4">
          <h1 className="text-lg text-gray-500">{product.title}</h1>
          <p className="text-sm font-bold text-black">{product.price}</p>
          <div className="text-gray-700 text-md">SKU: {product.sku}</div>
          <div className="text-gray-700 text-md">COLOR: {product.color}</div>

          <hr className="text-gray-400" />
          <h1 className="text-md">TYPE:</h1>
          <button className="px-8 py-2 border border-black">
            {product.type}
          </button>
          <h1 className="text-md">SIZE:</h1>
          <button className="px-8 py-2 border border-black">
            {product.size}
          </button>
          <div className="flex w-[25%] gap-6 px-5 py-2 border-gray-400 text-black border-1 text-lg">
            <p className="cursor-pointer" onClick={handleDecrement}>
              -
            </p>
            <p>{count}</p>
            <p className="cursor-pointer" onClick={() => setCount(count + 1)}>
              +
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <button
              className="mt-2 px-10 py-3 bg-black text-white hover:bg-transparent hover:border border-black hover:text-black"
              onClick={handleAddToCart}
            >
              ADD TO CART
            </button>
          </div>
          <hr />

          <div className="collapse bg-base-100 border-base-300 border mb-2">
            <input type="checkbox" />
            <div className="collapse-title font-semibold">
              PRODUCT DETAILS <span className="text-xl">&#9662;</span>
            </div>
            <div className="collapse-content text-sm">
              <p>{product.details}</p>
            </div>
          </div>
          <div className="collapse bg-base-100 border-base-300 border mb-2">
            <input type="checkbox" />
            <div className="collapse-title font-semibold">
              DELIVERY <span className="text-xl">&#9662;</span>
            </div>
            <div className="collapse-content text-sm">{product.delivery}</div>
          </div>
          <div className="collapse bg-base-100 border-base-300 border mb-2">
            <input type="checkbox" />
            <div className="collapse-title font-semibold">
              RETURNS & EXCHANGE <span className="text-xl">&#9662;</span>
            </div>
            <div className="collapse-content text-sm">
              {product.returnsExchange}
            </div>
          </div>
          <div className="collapse bg-base-100 border-base-300 border mb-5">
            <input type="checkbox" />
            <div className="collapse-title font-semibold">
              CARE INSTRUCTIONS <span className="text-xl">&#9662;</span>
            </div>
            <div className="collapse-content text-sm">
              {product.careInstructions}
            </div>
          </div>
        </div>
      </div>


    </div>
  );
};

export default ProductDetail;
