import React from 'react';
import CartItem from './CartItem';
import useCart from '../../contexts/useCart';
// If image is local, import it like this:
import emptyCartImg from '../../assets/image.png';

export const Cart = () => {
  const { Items } = useCart();

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {Items.length !== 0 ? (
        <ul className="space-y-4">
          {Items.map((Item) => (
            <li key={Item.id} className="border p-4 rounded-xl shadow-md bg-white">
              <CartItem product={Item} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-col items-center justify-center h-[60vh] text-gray-600">
          <img src={emptyCartImg} alt="Empty Cart" className="w-64 h-64 object-contain mb-6" />
          <h1 className="text-2xl font-semibold">Your Cart is Empty</h1>
        </div>
      )}
    </div>
  );
};
