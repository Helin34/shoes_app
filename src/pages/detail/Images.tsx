import React from 'react'
import type { DetailProps } from '../../types'


const Images = ({ images }: { images: string[] | string }) => {
  const safeImages =
    typeof images === "string" ? images.split(",") : images

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-3xl overflow-hidden">
      {safeImages.map((url, key) => (
        <div key={key} className="w-full h-64 sm:h-72 overflow-hidden">
          <img
            src={url.trim()}
            className="w-full h-full object-cover object-center block"
          />
        </div>
      ))}
    </div>
  )
}

export default Images
