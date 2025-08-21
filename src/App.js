import React, { useState } from 'react';
import FilterBar from './FilterBar';
import PromoCard from './PromoCard';

const promoData = [
  { id: 1, title: "🍕 Pizza O'zbegim", deal: "Buy 1 Get 1 Free", category: "Pizza", best: true, firstOrder: false },
  { id: 2, title: "🍔 Burger King", deal: "20% OFF over 70,000 so'm", category: "Burger", firstOrder: true },
  { id: 3, title: "🍣 SushiYo", deal: "2+1 on all rolls (until 9PM)", category: "Sushi", best: true, firstOrder: false },
  { id: 4, title: "🥤 FastDrink", deal: "Free drink with combo", category: "Drinks", firstOrder: true },
];

function App() {
  const [filter, setFilter] = useState("All");
  const [isFirstOrder, setIsFirstOrder] = useState(false);

  const filteredPromos = promoData
    .filter(p => filter === "All" || p.category === filter)
    .filter(p => !isFirstOrder || p.firstOrder);

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <h1 className="text-2xl font-bold mb-4 text-center text-indigo-600">🔥 PromoRadar Tashkent</h1>

      <FilterBar
        filter={filter}
        setFilter={setFilter}
        isFirstOrder={isFirstOrder}
        setIsFirstOrder={setIsFirstOrder}
      />

      <div className="grid gap-4">
        {filteredPromos.map(promo => (
          <PromoCard key={promo.id} promo={promo} />
        ))}
      </div>

      <footer className="text-center text-xs text-gray-400 mt-8">
        Built with ❤️ by You + ChatGPT
      </footer>
    </div>
  );
}

export default App;
