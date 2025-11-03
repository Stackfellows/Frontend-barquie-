import { useState } from "react";
import { FaSearch, FaShoppingBag, FaUser, FaChevronDown } from "react-icons/fa";

import MenuDrawer from "../UI/MenuDrawer";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [navHover, setNavHover] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState("Pakistan");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const countries = ["Pakistan", "India", "USA", "UK", "UAE"];
  const navigate = useNavigate()
  const handleOpenModal = () => {
    setShowModal(true);
    setMenuOpen(false);
  };

  return (
    <nav
      className={`fixed w-full border-b border-b-zinc-300  h-26 px-8 top-0 z-1 transition-all duration-300 ${navHover || menuOpen ? "bg-blend-color shadow-md" : "bg-white shadow-emerald-50"
        } ${navHover || menuOpen ? 'text-black' : 'text-black'}`}
      onMouseEnter={() => setNavHover(true)}
      onMouseLeave={() => setNavHover(false)}
    >
      <div className="max-w-7xl mx-auto mt-9 px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <button
              onClick={() => setMenuOpen(true)}
              className="focus:outline-none"
              aria-label="Toggle menu"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>

          <div className=" ml-18 text-center">
            <a href="/">
              <img
                src="https://cdn.shopify.com/s/files/1/2277/5269/files/Baroque_logo_24-Aug-2023_200x60@2x.png?v=1692878661.webp"
                alt="Baroque Logo"
                className="h-10 object-contain"
              />
            </a>

          </div>

          <div className="flex items-center space-x-6">

            <FaSearch className="cursor-pointer" />

            <FaUser onClick={() => navigate("/login")} className="cursor-pointer" />


            <FaShoppingBag className="cursor-pointer" onClick={() => navigate('/cart')} />

          </div>
        </div>
      </div>
      {menuOpen && (
        <div
          className="fixed inset-0    z-40"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <div
        className={`fixed top-0 left-0  h-full w-90 bg-white z-50 px-7 py-8 shadow-lg transform transition-transform duration-300 ${menuOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
      >
        <button
          onClick={() => setMenuOpen(false)}
          className="text-gray-700 hover:text-black absolute top-4 right-4 text-4xl"
        >
          &times;
        </button>

        <nav className="mt-16 flex flex-col space-y-6 text-gray-800 text-lg font-medium">

          <MenuDrawer />

        </nav>

        <button
          onClick={handleOpenModal}
          className="w-full fixed bottom-4 text-left pt-4 text-black font-mono text-lg font-medium hover:text-gray-800">
          PAKISTAN<select></select>
        </button>
      </div>


      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur bg-opacity-40">

          <div className="bg-white w-[90%] max-w-md p-8 rounded shadow-md relative">


            <h2 className="text-2xl font-semibold mb-4">Are you in the right place?</h2>
            <p className="mb-1 font-medium">Please select your shipping country.</p>
            <p className="text-sm text-gray-600 mb-6">
              Buy from the country of your choice. Remember that we can only ship your order to addresses located in the chosen country.
            </p>

            <div className="mb-8 relative">
              <label className="block text-sm font-medium text-gray-800 mb-1">Country</label>
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="w-full text-left border-b border-black py-2 flex justify-between items-center"
              >
                <span>{selectedCountry}</span>
                <FaChevronDown />
              </button>

              {dropdownOpen && (
                <ul className="absolute left-0 right-0 mt-2 bg-white border rounded shadow z-10">
                  {countries.map((country, index) => (
                    <li
                      key={index}
                      onClick={() => {
                        setSelectedCountry(country);
                        setDropdownOpen(false);
                      }}
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                    >
                      {country}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <a href="./">
              <button
                onClick={() => setShowModal(false)}
                className="w-full bg-black text-white py-3 text-lg font-medium hover:bg-gray-800"
              >
                Shop now
              </button>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;