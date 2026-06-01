import React from 'react'
import { numbers } from '../../utils/constants'
import type { FilterProps } from '../../types';



const Size = ({selected,setSelected}:FilterProps<string[]>) => {
  const toggle =(num:string)=>{
 const found=   selected.includes(num);

 if(!found){
  setSelected([...selected,num]);
 }
 else{
  setSelected(selected.filter((i)=>i !== num));
 }


    
  };

  console.log(selected)
  return (
    <div className='lg:mt-5'>
      <h2 className='mb-4 font-semibold'>Numara</h2>
      <div className='grid grid-cols-5 gap-4'>
        {numbers.map((num)=>{
          const found=selected.includes(num)
          return (
            <button type='button' onClick={()=>toggle(num)} className={`py-2 px-4 lg:px-0 text-center rounded-md cursor-pointer transition hover:bg-zinc-400 ${found ? "bg-black text-white-fa" : "bg-white-fa"} `}>
              {num}
            </button>
          )

        })}
      </div>
    </div>
  )
}

export default Size
