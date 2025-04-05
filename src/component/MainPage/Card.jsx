import React from 'react'

const Card = ({ img,title,price}) => {
    
  return (
    <div className="w-[200px] h-[200px] flex flex-col cursor-pointer items-center bg-indigo-500 m-1 rounded-2xl transition-transform transform hover:scale-105 hover:shadow-lg hover:shadow-indigo-500/50">
      <div>
        <img src={img} alt={title} className=" hover:border-2 hover:border-indigo-500 transition-all hover:p-4 h-[130px] w-[130px] p-1" />
      </div>
      <div className="p-1 text-center text-white">
        <h1 className="text-lg font-semibold">$ {price}</h1>
        <p className="text-sm truncate w-[180px]">{title}</p>
      </div>
    </div>
  )
}

export default Card