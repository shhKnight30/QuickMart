import React from 'react'
import useCart from '../../contexts/useCart'

const CartItem = ({product}) => {
  const {Items,setItems} = useCart()
  const handleRemoveItem= ()=>{
    setItems(Items.filter((Item)=>Item.id !==product.id))
  }
  console.log(product)
  return (
    <>
    <button
          className="top-3 right-3 text-red-500 text-2xl cursor-pointer"
          onClick={handleRemoveItem}
        >
          &times;
        </button>
    
    <div className="w-[400px] h-[120px] flex  cursor-pointer items-center bg-indigo-500 m-1 rounded-2xl transition-transform transform hover:scale-105 hover:shadow-lg hover:shadow-indigo-500/50"> 
        <div>
            <img src={product.image} alt="" className='object-contain p-2 rounded-2xl' />
        </div>
        <div className="p-1 text-center text-white">
        <h1 className="text-lg font-semibold">{product.price}</h1>
        <p className="text-sm w-[280px] overflow-hidden text-ellipsis line-clamp-2">
        {product.title}
    </p>
 
      </div>
    </div>
    </>
  )
}

export default CartItem