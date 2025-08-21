import React from 'react';

const categories = ["All", "Pizza", "Burger", "Sushi", "Drinks"];

function FilterBar({ filter, setFilter, isFirstOrder, setIsFirstOrder }) {
  return (
    <div className="flex gap-2 flex-wrap justify-center mb-6 items-center">
      {categories.map(cat => (
        <button
          key={cat}
          onClick={() => setFilter(cat)}
          className={`px-3 py-1 rounded-full text-sm border ${
            filter === cat ? 'bg-indigo-500 text-white' : 'bg-white text-gray-700'
          }`}
        >
          {cat}
        </button>
      ))}
      <div className="flex items-center">
        <input
          type="checkbox"
          id="first-order"
          checked={isFirstOrder}
          onChange={() => setIsFirstOrder(!isFirstOrder)}
          className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
        />
        <label htmlFor="first-order" className="ml-2 text-sm text-gray-700">
          1st Order Deals
        </label>
      </div>
    </div>
  );
}

export default FilterBar;
