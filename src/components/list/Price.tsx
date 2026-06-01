import React from 'react'
import type { Shoe } from '../../types'

const Price = ({item}:{item:Shoe}) => {
    let price=item.price;
    if(item.discount){
        price=(item.price *(100-item.discount) )/100;
    }
    console.log(price,item.price,item.discount)
  return (
    <div className={item.discount ? "text-yellow" :" text-white-fa"}>
       ${item.price}
      
    </div>
  )
}

export default Price
