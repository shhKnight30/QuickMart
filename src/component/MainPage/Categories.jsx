import React, { useEffect, useState } from "react";

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [imgs, setImgs] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        const uniqueCategory = [...new Set(data.map((items) => items.category))];
        setCategories(uniqueCategory);

        let unImg = [];
        let i = 0
        let j = 0  

        while (i < uniqueCategory.length) {
          const cat = uniqueCategory[i];
          if (cat === data[j].category) {
            unImg.push(data[j].image)
            i++;
            j++;
          } else {
            j++;
          }
        }
        setImgs(unImg);
      });
  }, []);

  return (
    <div className="mt-10   p-5 pb-10 flex flex-col items-center shadow-lg rounded-2xl bg-black drop-shadow-[0_4px_6px_rgba(255,255,255,0.6)]">
      {/* Title */}
      <h1 className="text-3xl font-bold text-indigo-600 mb-6">Categories</h1>

      {/* Categories List Container */}
      <div className="w-full max-w-5xl bg-indigo-600 shadow-lg rounded-lg p-6 drop-shadow-[0px_4px_8px_rgba(99,102,241,0.6)]">
        <ul className="flex flex-wrap gap-6 justify-center">
          {categories.map((category, index) => (
            <li
              key={index}
              className="flex flex-col items-center bg-zinc-800 rounded-xl p-4 shadow-md transition-transform transform hover:scale-110 hover:shadow-indigo-500/50"
            >
              {/* Category Name */}
              <div className="text-lg font-semibold text-white px-6 py-2 rounded-md bg-indigo-500/80 hover:bg-indigo-500 transition-all cursor-pointer">
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </div>

              {/* Category Image */}
              <div className="mt-3">
                <img
                  src={imgs[index]}
                  alt={category}
                  className="h-16 w-16 object-contain rounded-lg cursor-pointer hover:border-2 hover:border-indigo-500 transition-all hover:py-1.5"
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Categories;
