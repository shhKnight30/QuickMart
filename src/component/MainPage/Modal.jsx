import React from 'react'
import useCart from '../../contexts/useCart';



function Modal({ isModalOpen, selectedProduct, setIsModalOpen }) {
  if (!isModalOpen || !selectedProduct) return null;
  const {Items,setItems} = useCart()
  const handleAddToCart = ()=>{
    setItems([...Items,selectedProduct])
  }


  return (
    <div className="fixed inset-0 bg-black bg-o cursor-pointerpacity-70 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-[90%] max-w-2xl p-6 relative">
        <button
          className="absolute top-3 right-3 text-red-500 text-2xl cursor-pointer"
          onClick={() => setIsModalOpen(false)}
        >
          &times;
        </button>
        <div className="flex flex-col md:flex-row items-center gap-6">
          <img
            src={selectedProduct.image}
            alt={selectedProduct.title}
            className="w-[200px] h-[200px] object-contain"
          />
          <div className="flex flex-col gap-4">
            <h2 className="text-xl font-semibold">{selectedProduct.title}</h2>
            <p className="text-gray-600 text-sm">{selectedProduct.description}</p>
            <p className="text-lg font-bold text-indigo-600">${selectedProduct.price}</p>

            <div className="flex gap-4 mt-4 flex-wrap">
              <button className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700" onClick={handleAddToCart}>
                Add to Cart
              </button>
              <button className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600">
                Buy Now
              </button>
              <button className="px-4 py-2 bg-pink-500 text-white rounded hover:bg-pink-600">
                ❤️ Like
              </button>
              <button
                onClick={() =>
                  navigator.clipboard.writeText(window.location.href)
                }
                className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
              >
                Share
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Modal;
