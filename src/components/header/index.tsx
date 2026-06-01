import React from 'react'
import { FaSearch, FaUser } from 'react-icons/fa';
import { RxHamburgerMenu } from "react-icons/rx";
import { SiNike } from 'react-icons/si';
import { Link } from 'react-router-dom';
const Header = () => {
  return (
    <header className='relative grid grid-cols-3 items-center bg-white-fa p-4 md:p-5 lg:p-6 xl:p-8 text-gray-dark rounded-[12px] md:rounded-[16px] lg:rounded-[20px] xl:rounded-[24px] mb-6 md:mb-10 lg:mb-15 xl:mb-20 '>
      <nav className='flex gap-10 font-semibold max-lg:hidden'>
        <a href="">New Drops 🔥</a>
        <a href="">Men</a>
        <a href="">Women</a>
      </nav>
      <button className='lg:hidden'>
        <RxHamburgerMenu className='size-6'/>
      </button>

      <div className='flex justify-center'>
        <Link to="/" className="flex items-center gap-2">
  
  {/* ICON (small screen only) */}
  <SiNike className="text-red-400 text-5xl md:hidden" />

  {/* TEXT (large screen only) */}
  <span className="hidden md:block font-bold text-xl md:text-2xl lg:text-3xl text-red-400 tracking-widest">
    KICKS
  </span>

</Link>
      </div>
      <div className='flex items-center justify-end gap-5 lg:gap-10'>
        <FaUser className='size-4 md:size-5 lg:size-6 xl:size-7' />
        <FaSearch className='size-4 md:size-5  max-lg:hidden '/>
        <span className='size-[25px] md:size-[30px] lg:size-[40px] md:text-lg bg-red-400 rounded-full grid place-items-center font-open font-semibold'>0</span>
      </div>
      
    </header>
  )
}

export default Header
