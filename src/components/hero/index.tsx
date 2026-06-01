import React from 'react'

const Hero = () => {
  return (
    <div className='relative h-[30vh] sm:h-[30vh] md:h-[40vh] lg:h-[50vh] xl:h-[60vh] overflow-hidden rounded-2xl  '>
         <img src="/banner.png" className='w-full h-full object-cover object-center scale-105 md:scale-100 drop-shadow-xl opacity-90 '  alt=""  />
         
      <div className='absolute  top-1/2 -translate-y-1/2  left-4 md:left-10 lg:left-16 xl:left-20 text-white max-w-[60%]'>
        <p className='text-[12px] text-red-400 sm:text-[16px] lg:text-[24px] font-open xl:font-semibold '>Sadece geçerli süreyle</p>
        <h1 className='text-[20px] sm:text-[25px] md:text-[30px] lg:text-[50px] xl:text-[74px] font-semibold text-red-400'>%30 İndirim</h1>
        <p className='text-red-500 font-open text-[10px] sm:text-[12px] lg:text-[16px] xl:text-[20px] max-w-[60%]'>Rahatınız düşünülerek tasarlanan spor ayakkabılar, bir sonraki seansınıza tüm odağınızı verebilmenizi sağlar</p>

         <img
  src="/shoes.png"
  className="
    absolute bottom-0 
    right-[-20px] sm:right-0 md:right-[-10px] lg:right-[-30px]
    w-[180px] sm:w-[220px] md:w-[300px] lg:w-[420px]
    drop-shadow-2xl
    transition-all duration-300
    hover:scale-110
  "
/>
      </div>
     
    </div>
  )
}

export default Hero
