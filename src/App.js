import React, { useState } from 'react';

const promoData = [
  { id: 1, title: "🍕 Pizza O'zbegim", deal: "Buy 1 Get 1 Free", category: "Pizza", best: true },
  { id: 2, title: "🍔 Burger King", deal: "20% OFF over 70,000 so'm", category: "Burger" },
  { id: 3, title: "🍣 SushiYo", deal: "2+1 on all rolls (until 9PM)", category: "Sushi", best: true },
  { id: 4, title: "🥤 FastDrink", deal: "Free drink with combo", category: "Drinks" },
];

const categories = ["All", "Pizza", "Burger", "Sushi", "Drinks"];

function App() {
  const [filter, setFilter] = useState("All");

  const filteredPromos = filter === "All"
    ? promoData
    : promoData.filter(p => p.category === filter);

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <h1 className="text-2xl font-bold mb-4 text-center text-indigo-600">🔥 PromoRadar Tashkent</h1>

      <div className="flex gap-2 flex-wrap justify-center mb-6">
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
      </div>

      <div className="grid gap-4">
        {filteredPromos.map(promo => (
          <div key={promo.id} className="bg-white shadow rounded-xl p-4 border-l-4 border-indigo-500">
            <h2 className="text-lg font-semibold">{promo.title}</h2>
            <p className="text-gray-600">{promo.deal}</p>
            {promo.best && (
              <span className="inline-block mt-2 px-2 py-1 bg-yellow-400 text-xs rounded text-black">
                ⭐ Best Deal
              </span>
            )}
          </div>
        ))}
      </div>

      <footer className="text-center text-xs text-gray-400 mt-8">
        Built with ❤️ by You + ChatGPT
      </footer>
    </div>
  );
}

export default App;
