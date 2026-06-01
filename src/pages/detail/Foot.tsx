import React from 'react'
import type { DetailProps } from '../../types'
import { FaHeart, FaRegHeart } from 'react-icons/fa'
import xss from 'xss'

const Foot = ({data}:DetailProps) => {
  return (
    <div>
      <div className='flex flex-col gap-2 text-white'>
      <div className='flex gap-2'>
        <button className='flex-1 p-4   bg-black text-white-fa rounded-lg'>Sepete Ekle</button>
        <button className='bg-black p-4 rounded-lg text-white-fa'>
         <FaRegHeart />

        </button>
      </div>
      <button className='bg-blue p-4 rounded-lg text-white-fa'>Hemen Satın Al</button>
    </div>
    <div>
      <h2 className='font-semibold mt-8 mb-2 text-[24px] text-gray-dark'>Bu ürün hakkında</h2>

      <p className='font-open text-[20px] text-gray-dark' dangerouslySetInnerHTML={{__html:xss(data.description)}}></p>
    </div>
    </div>
  )
}

export default Foot
