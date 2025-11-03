import React, { useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

const EditProduct = () => {
  const [productData, setProductData] = useState({
    title: "",
    price: "",
    season: "",
    sku: "",
    color: "",
    type: "",
    size: "",
    details: "",
    delivery: "",
    returnsExchange: "",
    careInstructions: "",
    images: [],
  });
const {id} = useParams()
  function changeHandler(e) {
    const name = e.target.name;
    if (name === "images") {
      setProductData({
        ...productData,
        images: Array.from(e.target.files),
      });
    } else {
      setProductData({
        ...productData,
        [name]: e.target.value,
      });
    }
  }

  async function submitHandler(e) {
    e.preventDefault();

    const formData = new FormData();

    for (const key in productData) {
      if (key === "images") {
        productData.images.forEach((file) => {
          formData.append("images", file); 
        });
      } else {
        
        formData.append(key, productData[key]);
      }
    }

    try {
      const res = await axios.get(`http://localhost:5000/product/${id}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      console.log("Product created:", res.data);
      alert("Product added successfully!");

      setProductData({
        title: "",
        price: "",
        season: "",
        sku: "",
        color: "",
        type: "",
        size: "",
        details: "",
        delivery: "",
        returnsExchange: "",
        careInstructions: "",
        images: [],
      });

      document.getElementById("images").value = "";
    } catch (error) {
      console.error("Error creating product:", error);
      alert("Failed to add product.");
    }
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-center mt-6">ADD PRODUCT</h1>
      <form
        onSubmit={submitHandler}
        className="w-[50%] mx-auto p-6 bg-gray-100 my-10 rounded-md"
      >
        <label htmlFor="title" className="block text-sm mb-1">Product Name</label>
        <input
          id="title"
          name="title"
          type="text"
          placeholder="Enter product name"
          className="w-full px-4 py-2 border border-gray-300 rounded-md mb-3"
          value={productData.title}
          onChange={changeHandler}
          required
        />

        <label htmlFor="price" className="block text-sm mb-1">Price</label>
        <input
          id="price"
          name="price"
          type="text"
          placeholder="Enter price"
          className="w-full px-4 py-2 border border-gray-300 rounded-md mb-3"
          value={productData.price}
          onChange={changeHandler}
          required
        />

        <label htmlFor="season" className="block text-sm mb-1">Season</label>
        <input
          id="season"
          name="season"
          type="text"
          placeholder="e.g., SUMMER"
          className="w-full px-4 py-2 border border-gray-300 rounded-md mb-3"
          value={productData.season}
          onChange={changeHandler}
          required
        />

        <label htmlFor="sku" className="block text-sm mb-1">SKU</label>
        <input
          id="sku"
          name="sku"
          type="text"
          placeholder="e.g., ESUF4149"
          className="w-full px-4 py-2 border border-gray-300 rounded-md mb-3"
          value={productData.sku}
          onChange={changeHandler}
          required
        />

        <label htmlFor="color" className="block text-sm mb-1">Color</label>
        <input
          id="color"
          name="color"
          type="text"
          placeholder="Enter Color"
          className="w-full px-4 py-2 border border-gray-300 rounded-md mb-3"
          value={productData.color}
          onChange={changeHandler}
          required
        />

        <label htmlFor="type" className="block text-sm mb-1">Product Type</label>
        <input
          id="type"
          name="type"
          type="text"
          placeholder="e.g., UNSTITCHED"
          className="w-full px-4 py-2 border border-gray-300 rounded-md mb-3"
          value={productData.type}
          onChange={changeHandler}
          required
        />

        <label htmlFor="size" className="block text-sm mb-1">Product Size</label>
        <input
          id="size"
          name="size"
          type="text"
          placeholder="e.g., DEFAULT"
          className="w-full px-4 py-2 border border-gray-300 rounded-md mb-3"
          value={productData.size}
          onChange={changeHandler}
          required
        />

        <label htmlFor="images" className="block text-sm mb-1">Upload Product Images</label>
        <input
          id="images"
          name="images"
          type="file"
          multiple
          accept="image/*"
          className="w-full px-4 py-2 border border-gray-300 rounded-md mb-3"
          onChange={changeHandler}
        />

        <label htmlFor="details" className="block text-sm mb-1">Product Details</label>
        <textarea
          id="details"
          name="details"
          rows={2}
          placeholder="Enter product details"
          className="w-full px-4 py-2 border border-gray-300 rounded-md mb-3"
          value={productData.details}
          onChange={changeHandler}
          required
        />

        <label htmlFor="delivery" className="block text-sm mb-1">Delivery</label>
        <textarea
          id="delivery"
          name="delivery"
          rows={2}
          placeholder="e.g., Within 1 week"
          className="w-full px-4 py-2 border border-gray-300 rounded-md mb-3"
          value={productData.delivery}
          onChange={changeHandler}
          required
        />

        <label htmlFor="returnsExchange" className="block text-sm mb-1">Returns & Exchange</label>
        <textarea
          id="returnsExchange"
          name="returnsExchange"
          rows={2}
          placeholder="e.g., 10 days"
          className="w-full px-4 py-2 border border-gray-300 rounded-md mb-3"
          value={productData.returnsExchange}
          onChange={changeHandler}
          required
        />

        <label htmlFor="careInstructions" className="block text-sm mb-1">Care Instructions</label>
        <textarea
          id="careInstructions"
          name="careInstructions"
          rows={2}
          placeholder="e.g., Dry Clean Only"
          className="w-full px-4 py-2 border border-gray-300 rounded-md mb-3"
          value={productData.careInstructions}
          onChange={changeHandler}
          required
        />

        <div className="flex justify-center mt-2">
          <button type="submit" className="py-2 px-10 bg-black text-white rounded-sm">
            Update
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditProduct;
