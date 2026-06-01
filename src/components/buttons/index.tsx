import React from 'react'
import { FaChevronDown } from 'react-icons/fa'
import { IoFilter } from 'react-icons/io5'

const Buttons = ({open}:{open:()=>void}) => {
  return (
    <div className='my-8 text-red-400 flex gap-5 lg:hidden'>
      <button onClick={open} className='flex-1 bg-white-fa rounded-md p-2 px-4 flex gap-4 items-center justify-between hover:bg-gray-100'>Filtreler
        <IoFilter />
      </button>
      <button className='flex-1 bg-white-fa rounded-md p-2 px-4 flex gap-4 items-center justify-between hover:bg-gray-100'>Sırala
        <FaChevronDown />
      </button>
    </div>
  )
}

export default Buttons
