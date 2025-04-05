import React from 'react'
import CartItem from './CartItem'
import useCart from '../../contexts/useCart'
export const Cart = () => {
    const {Items,setItems} = useCart()
  return (
   <>
    {Items.length!=0?
      
      <div>
        {Items.map((Item)=>(
          <div key={Item.id} className='w-[1280px] m-auto'>
           <CartItem/>
          </div>
        ))}
      </div>
    
    
    :
    <div>
      how you doinf
    </div>
  }
  
   </>
  )
}
