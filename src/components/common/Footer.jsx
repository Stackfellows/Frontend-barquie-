import React from "react";

const Footer = () => {
  return (
    <div>
      <footer className="footer w-[90%] mx-auto sm:footer-horizontal text-base-content py-20">
        <nav>
          <h6
            className="text-black mb-3"
            style={{ fontWeight: "700", fontSize: "15px" }}
          >
            About
          </h6>
          <a className="link link-hover text-gray-600">Who We Are</a>
          <a className="link link-hover text-gray-600">Our Responsibilty</a>
          <a className="link link-hover text-gray-600">Service We Provide</a>
          <a className="link link-hover text-gray-600">Careers</a>
          <a className="link link-hover text-gray-600">Careers</a>
          <a className="link link-hover text-gray-600">Legal</a>
          <p className="text-gray-600">
            Our Shop: First Floor, Dolmen Mall, <br /> Shop No F-06,
            <br /> A Block DHA Phase 6, Lahore
          </p>
        </nav>
        <nav>
          <h6
            className="text-black mb-3"
            style={{ fontWeight: "700", fontSize: "15px" }}
          >
            Company
          </h6>{" "}
          <a className="link link-hover text-gray-600">Customer Service</a>
          <a className="link link-hover text-gray-600">Dispatch Timeline</a>
          <a className="link link-hover text-gray-600">Email:Info@broque.pk</a>
          <a className="link link-hover text-gray-600">
            Call: +92 325 700 1111
          </a>
          <a className="link link-hover text-gray-600">
            WhatsApp: +92 325 7001111
          </a>
        </nav>
        <nav>
          <h6
            className="text-black mb-3"
            style={{ fontWeight: "700", fontSize: "15px" }}
          >
            Policies
          </h6>
          <a className="link link-hover text-gray-600">Privacy Policy</a>
          <a className="link link-hover text-gray-600">Refund Policy</a>
          <a className="link link-hover text-gray-600">Shipping Policy</a>
          <a className="link link-hover text-gray-600">Terms of Service</a>
          <a className="link link-hover text-gray-600">Exchange Information</a>
        </nav>
      </footer>
      <div className="w-[90%] mx-auto">
        <span class="inline-flex sm:ml-auto sm:mt-0 mt-2 gap-4 justify-center sm:justify-center">
          <a class="text-gray-500">
            <svg
              fill="currentColor"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              class="w-5 h-5"
              viewBox="0 0 24 24"
            >
              <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path>
            </svg>
          </a>
          <a class="ml-3 text-gray-500">
            <svg
              fill="currentColor"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              class="w-5 h-5"
              viewBox="0 0 24 24"
            >
              <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"></path>
            </svg>
          </a>
          <a class="ml-3 text-gray-500">
            <svg
              fill="none"
              stroke="currentColor"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              class="w-5 h-5"
              viewBox="0 0 24 24"
            >
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01"></path>
            </svg>
          </a>
          <a class="ml-3 text-gray-500">
            <svg
              fill="currentColor"
              stroke="currentColor"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="0"
              class="w-5 h-5"
              viewBox="0 0 24 24"
            >
              <path
                stroke="none"
                d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"
              ></path>
              <circle cx="4" cy="4" r="2" stroke="none"></circle>
            </svg>
          </a>
        </span>
      </div>
      <p class="text-sm text-gray-500 py-10 text-center">© 2025 Baroque —</p>
    </div>
  );
};

export default Footer;
