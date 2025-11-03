import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import axios from "axios";
const OrderForm = () => {
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [showBillingAddress, setShowBillingAddress] = useState(false);
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();
  const [userData, setUserData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    apartment: "",
    city: "",
    postalCode: "",
    phone: "",
    cardNumber: "",
    cardDate: "",
    cvv: "",
    cardUserName: "",
    billingAddress:"",
    billingCity:"",
    billingPostalCode:""
  });
  function changeHandler(e) {
    const name = e.target.name;
    const value = e.target.value;
    console.log(name, value);
    setUserData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  }

  async function submitHandler(e) {
    e.preventDefault();
    const {
      email,
      firstName,
      lastName,
      address,
      apartment,
      city,
      postalCode,
      phone,
    } = userData;

    if (
      email &&
      firstName &&
      lastName &&
      address &&
      apartment &&
      city &&
      postalCode &&
      phone
    ) {
      let user = {
        email,
        firstName,
        lastName,
        address,
        apartment,
        city,
        postalCode,
        phone,
      };
      setUsers([...users, user]);
      const res = await axios.post("http://localhost:5000/order",userData);
      console.log(res)
      toast.success("Order Placed Successfully");
      // navigate('/')
    } else {
      toast.error("Please fill all fields");
      // console.log("Please fill all fields");
      setUserData({
        email: "",
        firstName: "",
        lastName: "",
        address: "",
        apartment: "",
        city: "",
        postalCode: "",
        phone: " ",
        cardNumber: "",
        cardDate: "",
        cvv: "",
        cardUserName: "",
      });
    }
  }

  return (
    <section className="body-font relative">
      <div className="container px-5 py-24 mx-auto flex sm:flex-nowrap flex-wrap">
        <form
          onSubmit={submitHandler}
          className="lg:w-1/2 md:w-1/2 bg-white flex flex-col md:ml-auto w-full md:py-6 md:mt-0 px-8"
          style={{ borderRight: "1px solid gray" }}
        >
          <div className="flex justify-between">
            <h2 className="text-2xl font-medium title-font mb-4">Contact</h2>
            <p className="underline" onClick={() => navigate("/login")}>
              login
            </p>
          </div>
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={userData.email}
            onChange={changeHandler}
            className="w-full mb-2 bg-white rounded-md border border-gray-300 text-base px-3 py-3"
          />
          <div className="flex items-center gap-2 mb-6">
            <input
              type="checkbox"
              defaultChecked
              className="checkbox checkbox-sm"
            />
            <span className="text-sm">Email me with news and offers</span>
          </div>

          <h2 className="text-2xl font-medium title-font mb-4">Delivery</h2>
          <div className="relative mb-4">
            <label className="text-xs text-gray-500 bg-white px-1 absolute top-[-10px] left-3">
              Country/Region
            </label>
            <select className="w-full bg-white rounded-md border-gray-300 border-1 px-3 py-4 text-sm">
              <option>Pakistan</option>
            </select>
          </div>

          <div className="flex justify-between mb-3">
            <input
              type="text"
              placeholder="First Name"
              name="firstName"
              value={userData.firstName}
              onChange={changeHandler}
              className="w-[48%] mb-2 border-1 border-gray-300 px-3 py-3 rounded-md"
            />
            <input
              type="text"
              placeholder="Last Name"
              name="lastName"
              value={userData.lastName}
              onChange={changeHandler}
              className="w-[48%] mb-2 rounded-md px-3 py-3 border-gray-300 border-1"
            />
          </div>
          <input
            type="text"
            placeholder="Address"
            name="address"
            value={userData.address}
            onChange={changeHandler}
            className="w-full mb-4 border-1 border-gray-300 rounded-md py-3 px-3"
          />
          <input
            type="text"
            placeholder="Apartment, suite, etc. (optional)"
            name="apartment"
            value={userData.apartment}
            onChange={changeHandler}
            className="w-full mb-4 px-3 border-1 border-gray-300 rounded-md py-3 "
          />
          <div className="flex justify-between mb-3">
            <input
              type="text"
              placeholder="City"
              name="city"
              value={userData.city}
              onChange={changeHandler}
              className="w-[48%] mb-2 border-1 border-gray-300 rounded-md py-3 px-3 "
            />
            <input
              type="number"
              placeholder="Postal Code"
              name="postalCode"
              value={userData.postalCode}
              onChange={changeHandler}
              className="w-[48%] mb-2 border-1 border-gray-300 rounded-md py-3 px-3"
            />
          </div>
          <input
            type="number"
            placeholder="Phone"
            name="phone"
            value={userData.phone}
            onChange={changeHandler}
            className="w-full mb-3 border-1 border-gray-300 rounded-md py-3 px-3"
          />

          <div className="flex items-center gap-2 mb-6">
            <input type="checkbox" className="checkbox checkbox-sm" />
            <span className="text-sm">Save this information for next time</span>
          </div>

          <label className="text-md text-black font-semibold mb-3">
            Select your city
          </label>
          <select className="w-full mb-6 border-1 border-gray-300 rounded-md px-3 py-3 text-sm">
            <option>PAKISTAN</option>
            <option>ABBOTABAD</option>
            <option>ALIPUR</option>
            <option>BHAWAL NAGAR</option>
            <option>BHAWAL PUR</option>
          </select>
          <label
            for="shipping"
            className="leading-7 text-md text-black mb-3 font-semibold"
          >
            Shipping method
          </label>
          <div className="flex justify-between w-full py-3 px-4 border-black border-1 rounded-lg mb-8">
            <p>Local Delivery</p>
            <h1 className="font-bold">FREE</h1>
          </div>

          <h2 className="text-2xl font-medium title-font mb-4 mt-6">Payment</h2>
          <div className="space-y-4 mb-4">
            <div
              className={`p-4 border rounded cursor-pointer ${
                paymentMethod === "cod" ? "border-black" : "border-gray-300"
              }`}
              onClick={() => {
                setPaymentMethod("cod");
                setShowBillingAddress(false);
              }}
            >
              <input
                type="radio"
                name="payment"
                checked={paymentMethod === "cod"}
                onChange={() => setPaymentMethod("cod")}
              />
              <label className="ml-2 font-semibold">Cash on Delivery</label>
            </div>

            {paymentMethod === "cod" && (
              <div className="ml-4 mt-2">
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={showBillingAddress}
                    onChange={() => setShowBillingAddress(!showBillingAddress)}
                  />
                  <span className="text-sm">
                    Use a different billing address
                  </span>
                </label>
              </div>
            )}

            <div
              className={`p-4 border rounded cursor-pointer ${
                paymentMethod === "credit" ? "border-black" : "border-gray-300"
              }`}
              onClick={() => {
                setPaymentMethod("credit");
                setShowBillingAddress(false);
              }}
            >
              <input
                type="radio"
                name="payment"
                checked={paymentMethod === "credit"}
                onChange={() => setPaymentMethod("credit")}
              />
              <label className="ml-2 font-semibold">Credit Card</label>
            </div>
          </div>

          {paymentMethod === "credit" && (
            <div className="space-y-4 mb-4">
              <input
                type="number"
                placeholder="Card Number"
                name="cardNumber"
                value={userData.cardNumber}
                onChange={changeHandler}
                className="w-full border-1 border-gray-300 rounded-md py-3  px-3 "
              />
              <div className="flex justify-between">
                <input
                  type="date"
                  placeholder="Expiry Date (MM/YY)"
                  name="cardDate"
                  value={userData.cardDate}
                  onChange={changeHandler}
                  className="w-[48%] border-1 border-gray-300 rounded-md py-3 px-3 "
                />
                <input
                  type="number"
                  placeholder="CVV"
                  name="cvv"
                  value={userData.cvv}
                  onChange={changeHandler}
                  className="w-[48%] border-1 border-gray-300 rounded-md py-3  px-3 "
                />
              </div>
              <input
                type="text"
                placeholder="Name on Card"
                name="cardUserName"
                value={userData.cardUserName}
                onChange={changeHandler}
                className="w-full border-1 border-gray-300 rounded-md py-3  px-3"
              />
            </div>
          )}

          {showBillingAddress && (
            <div className="mt-4 space-y-3 border-t pt-4">
              <h3 className="text-lg font-medium">Billing Address</h3>
              <input
                type="text"
                placeholder="Address"
                name="billingAddress"
                value={userData.billingAddress}
                className="w-full border-1 border-gray-300 rounded-md py-3  px-3 "
              />
              <input
                type="text"
                placeholder="City"
                name="billingCity"
                value={userData.billingCity}
                className="w-full border-1 border-gray-300 rounded-md py-3  px-3 "
              />
              <input
                type="number"
                placeholder="Postal Code"
                name="billingPostalCode"
                value={userData.billingPostalCode}
                className="w-full border-1 border-gray-300 rounded-md py-3  px-3 "
              />
            </div>
          )}

          <button
            type="submit"
            className="mt-6 text-white bg-black hover:bg-transparent hover:border-1 hover:border-black hover:text-black py-3 px-6 rounded"
          >
            Complete Order
          </button>
        </form>

        <div className="lg:w-1/2 md:w-1/2 bg-gray-100 rounded-lg overflow-hidden sm:mr-10 p-10 flex items-end justify-start relative" />
      </div>
    </section>
  );
};

export default OrderForm;
