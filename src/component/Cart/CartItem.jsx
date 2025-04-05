import React from 'react'

const CartItem = ({product,showItem,  setShowItems}) => {
  return (
    <>
    <button
          className="top-3 right-3 text-red-500 text-2xl cursor-pointer"
          onClick={() => setIsModalOpen(false)}
        >
          &times;
        </button>
    
    <div className="w-[400px] h-[120px] flex  cursor-pointer items-center bg-indigo-500 m-1 rounded-2xl transition-transform transform hover:scale-105 hover:shadow-lg hover:shadow-indigo-500/50"> 
        <div>
            <img src="src\assets\product-jpeg.jpg" alt="" className='object-contain p-2 rounded-2xl' />
        </div>
        <div className="p-1 text-center text-white">
        <h1 className="text-lg font-semibold">price</h1>
        <p className="text-sm w-[280px] overflow-hidden text-ellipsis line-clamp-2">
        title Lorem, ipsum dolor sit amet consectetur adipisicing elit. Facere rerum consequatur, suscipit eaque a autem saepe ullam eius quae odit corporis aperiam odio! Veritatis mollitia quod quidem nihil ipsa inventore!
    </p>
 
      </div>
    </div>
    </>
  )
}

export default CartItem