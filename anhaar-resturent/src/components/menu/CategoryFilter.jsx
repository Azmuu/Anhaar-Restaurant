import { LayoutGrid, Camera, Soup, UtensilsCrossed, CircleDot } from 'lucide-react';

const icons = {
  all: LayoutGrid,
  breakfast: Camera,
  soups: Soup,
  pasta: UtensilsCrossed,
  main: CircleDot,
};

export default function CategoryFilter({ categories, selectedId, onSelect, itemCounts = {} }) {
  const list = categories?.length
    ? [{ _id: null, name: 'All', slug: 'all' }, ...categories]
    : [
        { _id: null, name: 'All', slug: 'all' },
        { _id: 'b', name: 'Breakfast', slug: 'breakfast' },
        { _id: 's', name: 'Soups', slug: 'soups' },
        { _id: 'p', name: 'Pasta', slug: 'pasta' },
        { _id: 'm', name: 'Main C', slug: 'main' },
      ];

  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {list.map((cat) => {
        const Icon = icons[cat.slug] || LayoutGrid;
        const isActive = (selectedId == null && !cat._id) || selectedId === cat._id;
        const count = itemCounts[cat._id] ?? itemCounts[cat.slug] ?? 0;
        return (
          <button
            key={cat._id ?? cat.slug}
            type="button"
            onClick={() => onSelect(cat._id || null)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium transition-colors ${
              isActive
                ? 'bg-[#22c55e]/20 text-[#22c55e] border border-[#22c55e]/50'
                : 'bg-slate-700/50 text-slate-300 border border-slate-600 hover:bg-slate-600/50'
            }`}
          >
            <Icon className="w-4 h-4" />
            <span>{cat.name}</span>
            {count > 0 && (
              <span className="text-xs opacity-80">{count} Items</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
