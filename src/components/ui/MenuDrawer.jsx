import React, { useState } from 'react';
import { FaFacebookF, FaInstagram, FaYoutube, FaWhatsapp, FaSnapchatGhost } from "react-icons/fa";
import { SiTiktok } from "react-icons/si";
import { Link } from 'react-router-dom';

const MenuDrawer = () => {
  const [activeDrawer, setActiveDrawer] = useState('');

  const handleClick = (item) => {
    setActiveDrawer(activeDrawer === item ? '' : item);
  };

  const closeDrawer = () => {
    setActiveDrawer('');
  };

  return (
    <>
      <div className="flex flex-col gap-6 overflow-auto max-h-[70vh] pr-2">
        <a
          href="#"
          
          className="font-mono pb-4 border-b border-b-zinc-300 hover:text-black text-rose-600"
        >
          SPECIAL PRICES
        </a>

        <a
          href="product-details"
          onClick={(e) => { e.preventDefault(); handleClick('EID LAWN'); }}
          className="font-mono pb-4 border-b border-b-zinc-300 hover:text-black"
        >
          EID LAWN
        </a>

        <Link
          to="unstitched"
          onClick={(e) => { e.preventDefault(); handleClick('UNSTITCHED'); }}
          className="font-mono pb-4 border-b border-b-zinc-300 hover:text-black"
        >
          UNSTITCHED
        </Link>

        <a
          href="#"
          onClick={(e) => { e.preventDefault(); handleClick('STITCHED'); }}
          className="font-mono pb-4 border-b border-b-zinc-300 hover:text-black"
        >
          STITCHED
        </a>

        <a
          href="#"
          onClick={(e) => { e.preventDefault(); handleClick('READY TO WEAR'); }}
          className="font-mono pb-4 border-b border-b-zinc-300 hover:text-black"
        >
          READY TO WEAR
        </a>

        <a
          href="#"
          onClick={(e) => { e.preventDefault(); handleClick('ESSENTIALS'); }}
          className="font-mono pb-4 border-b border-b-zinc-300 hover:text-black"
        >
          ESSENTIALS
        </a>

        <a
          href="#"
          onClick={(e) => { e.preventDefault(); handleClick('CHANTELLE'); }}
          className="font-mono pb-4 border-b border-b-zinc-300 hover:text-black"
        >
          CHANTELLE
        </a>

        <div className="flex items-center justify-center border-b border-zinc-300 space-x-6 py-4">
          <a href="#" className="text-gray-600 hover:text-blue-600 text-xl"><FaFacebookF /></a>
          <a href="#" className="text-gray-600 hover:text-pink-500 text-xl"><FaInstagram /></a>
          <a href="#" className="text-gray-600 hover:text-red-600 text-xl"><FaYoutube /></a>
          <a href="#" className="text-gray-600 hover:text-green-500 text-xl"><FaWhatsapp /></a>
          <a href="#" className="text-gray-600 hover:text-black text-xl"><SiTiktok /></a>
          <a href="#" className="text-gray-600 hover:text-yellow-400 text-xl"><FaSnapchatGhost /></a>
        </div>
      </div>

    
      {activeDrawer && (
        <div
          className="fixed top-0 h-full w-80 bg-white shadow-xl z-[60] px-6 py-4 border-l border-zinc-300"
          style={{ left: "320px" }}
        >
          <button
            onClick={closeDrawer}
            className="absolute top-4 right-4 text-black text-2xl"
          >
            ✕
          </button>
          <h2 className="mt-12 text-xl font-semibold">{activeDrawer}</h2>
         <p className="mt-4 text-sm space-y-2">
 
  {activeDrawer === 'EID LAWN' && (
    <div className='font-mono text-base  uppercase tracking-widest'>
      <p className='cursor-pointer py-3 border-b border-b-zinc-300 '><Link to="/unstitched">Unstitched</Link></p>
     
      <p className='cursor-pointer py-3 border-b border-b-zinc-300'>Stitched</p>
    </div>
  )}
  {activeDrawer === 'UNSTITCHED' && (
    <div className='font-mono text-base uppercase tracking-widest'>
      <p className='cursor-pointer py-3 border-b border-b-zinc-300 '>Shop All</p>
      <p className='cursor-pointer py-3 border-b border-b-zinc-300'>Formal</p>
      <p className='cursor-pointer py-3 border-b border-b-zinc-300'>Velvet</p>
      <p className='cursor-pointer py-3 border-b border-b-zinc-300'>Summer</p>
      <p className='cursor-pointer py-3 border-b border-b-zinc-300'>Winter</p>
    </div>
  )}
  {activeDrawer === 'STITCHED' && (
    <div className='font-mono text-base uppercase tracking-widest'>
      <p className='cursor-pointer py-3 border-b border-b-zinc-300 '>Shop All</p>
      <p className='cursor-pointer py-3 border-b border-b-zinc-300'>Formal</p>
      <p className='cursor-pointer py-3 border-b border-b-zinc-300'>Velvet</p>
      <p className='cursor-pointer py-3 border-b border-b-zinc-300'>Summer</p>
      <p className='cursor-pointer py-3 border-b border-b-zinc-300'>Winter</p>
    </div>
  )}
  {activeDrawer === 'READY TO WEAR' && (
    <div className='font-mono text-base uppercase tracking-widest'>
      <p className='cursor-pointer py-3 border-b border-b-zinc-300 '>Shop All</p>
      <p className='cursor-pointer py-3 border-b border-b-zinc-300'>Formal</p>
      <p className='cursor-pointer py-3 border-b border-b-zinc-300'>Velvet</p>
      <p className='cursor-pointer py-3 border-b border-b-zinc-300'>Summer</p>
      <p className='cursor-pointer py-3 border-b border-b-zinc-300'>Winter</p>
    </div>
  )}
  {activeDrawer === 'ESSENTIALS' && (
    <div className='font-mono text-base uppercase tracking-widest'>
      <p className='cursor-pointer py-3 border-b border-b-zinc-300 '>Shop All</p>
      <p className='cursor-pointer py-3 border-b border-b-zinc-300'>Ensembles</p>
      <p className='cursor-pointer py-3 border-b border-b-zinc-300'>Dupattas</p>
      <p className='cursor-pointer py-3 border-b border-b-zinc-300'>Bottoms</p>
    </div>
  )}
  {activeDrawer === 'CHANTELLE' && (
    <div className='font-mono text-base uppercase tracking-wider'>
      <p className='cursor-pointer py-3 border-b border-b-zinc-300 '>Unstitched</p>
     
      <p className='cursor-pointer py-3 border-b border-b-zinc-300'>Stitched</p>
    </div>
  )}
</p>

        </div>
      )}
    </>
  );
};

export default MenuDrawer;