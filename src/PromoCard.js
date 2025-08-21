import React from 'react';

function PromoCard({ promo }) {
  return (
    <div className="bg-white shadow rounded-xl p-4 border-l-4 border-indigo-500">
      <h2 className="text-lg font-semibold">{promo.title}</h2>
      <p className="text-gray-600">{promo.deal}</p>
      {promo.best && (
        <span className="inline-block mt-2 px-2 py-1 bg-yellow-400 text-xs rounded text-black">
          ⭐ Best Deal
        </span>
      )}
    </div>
  );
}

export default PromoCard;
