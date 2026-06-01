import React from 'react'
import { colors } from '../../utils/constants'
import type { FilterProps } from '../../types';

const Color = ({selected,setSelected}:FilterProps<string[]>) => {
  const toggle =(color:string)=>{
 const found=   selected.includes(color);

 if(!found){
  setSelected([...selected,color]);
 }
 else{
  setSelected(selected.filter((i)=>i !== color));
 }


    
  };

  console.log(selected)
  return (
    <div className='lg:mt-5'>
      <h2 className='mb-4 font-semibold'>Renk</h2>
      <div className='grid grid-cols-5 gap-4'>
        {colors.map((color)=>{
          const found=selected.includes(color.id)
          return (
            <button type='button' onClick={()=>toggle(color.id)} style={{ backgroundColor: `#${color.code}` }} className={`py-2 px-4 lg:px-0 text-center rounded-md cursor-pointer transition hover:bg-zinc-400 text-transparent select-none ${found ? "ring-[4px]" : "bg-white-fa"} `}>
              .</button>
            
            
          )

        })}
      </div>
    </div>
  )
}

export default Color
