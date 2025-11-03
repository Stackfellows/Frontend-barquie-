// src/Components/Auth/Login.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
const Login = () => {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  async function submitHandler(e) {
    e.preventDefault();
    const res = await axios.post("http://localhost:5000/user", { email });
    console.log(res);
    navigate("/")
    setEmail("")

  }
  // async function deleteUser(id){
  //   await axios.delete(`http://localhost:5000/user/${id}`)
  //   let user = email.filter((user)=>user._id !== id)
  //   setEmail(user)
  // }
  return (
<div className="w-[90%] sm:w-[70%] md:w-[60%] lg:w-[45%] xl:w-[35%] mx-auto rounded-2xl bg-[#e7e7e6eb] py-8 px-6 shadow-xl my-10">
      <div className="mb-10  mt-10 flex justify-center">
        <img
          src="https://cdn.shopify.com/s/files/1/2277/5269/files/Baroque_logo_24-Aug-2023_200x60@2x.png?v=1692878661.webp"
          alt="Baroque Logo"
          className="h-13 object-contain"
        />
      </div>

      <h2 className="mb-1 text-left text-2xl font-sanserif font-semibold tracking-wide text-gray-800">
        Log in
      </h2>

      <form onSubmit={submitHandler} className="space-y-2">
        <div>
          <label htmlFor="email" className="block text-sm mb-4 text-gray-700">
            Enter your email and we'll send you a login code
          </label>
          <input
            type="email"
            id="email"
            required
            name="email"
            placeholder="mail@site.com"
            className="input validator mt-1 w-full rounded-md border bg-[#e7e7e6eb]  border-gray-300 p-2 focus:ring-black"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <div className="validator-hint">Enter valid email address</div>
        </div>
        <a href="">
          <button
            type="submit"
            className="w-full rounded bg-black border  px-4 py-3 tracking-wider font-medium  text-white hover:bg-white hover:text-black"
          >
            Continue
          </button>
        </a>
      </form>

      <p
        className="mt-10 hover:underline text-sm cursor-pointer "
        onClick={() => navigate("/privacy")}
      >
        privacy
      </p>
    </div>
  );
};

export default Login;
