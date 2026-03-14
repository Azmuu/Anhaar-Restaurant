import { Leaf, Beef, Plus, Minus } from 'lucide-react';

const dietaryIcons = { veg: Leaf, 'non-veg': Beef, vegan: Leaf };
const dietaryLabels = { veg: 'Veg', 'non-veg': 'Non Veg', vegan: 'Vegan' };

export default function MenuCard({ item, quantity = 0, onAdd, onRemove }) {
  const DietaryIcon = dietaryIcons[item.dietary] || Leaf;
  const price = item.discountPercent
    ? (item.price * (1 - item.discountPercent / 100)).toFixed(2)
    : item.price;

  return (
    <div className="bg-slate-800 rounded-xl border border-slate-600 overflow-hidden hover:border-[#22c55e]/50 transition-colors flex flex-col">
      <div className="relative aspect-[4/3] bg-slate-700">
        {item.image ? (
          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-500">
            No image
          </div>
        )}
        {item.discountPercent > 0 && (
          <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-[#22c55e] text-white text-xs font-semibold">
            {item.discountPercent}% OFF
          </span>
        )}
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="font-semibold text-white mb-1">{item.name}</h3>
        {item.description && (
          <p className="text-slate-400 text-sm mb-2 line-clamp-2">{item.description}</p>
        )}
        <p className="text-[#22c55e] font-semibold mb-2">${Number(price).toFixed(2)}</p>
        <div className="flex items-center gap-2 mb-3">
          <span className="inline-flex items-center gap-1 text-xs text-slate-400">
            <DietaryIcon className="w-3.5 h-3.5" />
            {dietaryLabels[item.dietary] || item.dietary}
          </span>
        </div>
        {quantity > 0 ? (
          <div className="flex items-center justify-between mt-auto pt-2 border-t border-slate-600">
            <button
              type="button"
              onClick={() => onRemove?.(item)}
              className="w-10 h-10 rounded-lg bg-[#22c55e]/20 text-[#22c55e] flex items-center justify-center hover:bg-[#22c55e]/30"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="font-medium text-white">{quantity}</span>
            <button
              type="button"
              onClick={() => onAdd?.(item)}
              className="w-10 h-10 rounded-lg bg-[#22c55e] text-white flex items-center justify-center hover:bg-[#16a34a]"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => onAdd?.(item)}
            className="mt-auto pt-2 text-[#22c55e] font-medium hover:underline"
          >
            Add to Dish
          </button>
        )}
      </div>
    </div>
  );
}
