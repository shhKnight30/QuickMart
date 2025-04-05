import React, { useEffect, useState } from 'react'
import Card from './Card'
import Modal from './Modal'
import Categories from './Categories'

const Main = () => {
    const [products, setProducts] = useState([])
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    useEffect(()=>{
        fetch('https://fakestoreapi.com/products')
        .then((res)=> res.json())
        .then((data)=> setProducts(data))
        
    })
    const chunkArray = (arr) => {
        return arr.reduce((acc, _, i) => {
          if (i % 5 === 0) acc.push(arr.slice(i, i + 5));
          return acc;
        }, []);
      };
      const productChunks = chunkArray(products, 5);
  return (
    <>
    <div>
            <Categories/>
        </div>
    <div className='mx-auto my-15 w-[1280px] justify-center'>
    {productChunks.map((chunks,index) => (
        <div key={index} className="row flex object-contain justify-evenly mb-3 items-center rounded-3xl py-5 drop-shadow-[0_4px_6px_rgba(255,255,255,0.6)] bg-black">  
        {
            chunks.map((product)=>(
              <div key={product.id} onClick={() => {
                setSelectedProduct(product);
                setIsModalOpen(true);
              }}>
              <Card img={product.image} key={product.id} title={product.title} price={product.price}  />
              </div>
              
            ))
          }
    </div>
  ))}
  <Modal
  isModalOpen={isModalOpen}
  selectedProduct={selectedProduct}
  setIsModalOpen={setIsModalOpen}
/>
  
</div>
</>
  )
}

export default Main