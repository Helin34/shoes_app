import React from 'react'
import type { FilterProps } from '../../types'



const Gender = ({selected,setSelected}:FilterProps<string>) => {
  return (
    <div className=''>
      <h2 className='mb-4 font-semibold '>Cinsiyet</h2>
      <div className='flex items-center gap-3'>
        <input type="radio" id="men" onClick={()=>setSelected("men")} checked={selected === "men"} name="gender" />
        <label htmlFor="men" className='font-semibold'>Erkek</label>
      </div>
      <div className='flex items-center gap-3'>
        <input type="radio" id="women"  onClick={()=>setSelected("women")} checked={selected === "women"} name="gender" />
        <label htmlFor="women" className='font-semibold'>Kadın</label>
      </div>
    </div>
  )
}

export default Gender
