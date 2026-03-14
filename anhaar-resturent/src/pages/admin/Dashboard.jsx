import { useState, useMemo } from 'react';
import { useOutletContext } from 'react-router-dom';
import CategoryFilter from '../../components/menu/CategoryFilter';
import MenuCard from '../../components/menu/MenuCard';
import { getMenuItems } from '../../services/menuService';
import { useFetch } from '../../hooks/useFetch';

export default function Dashboard() {
  const { search, selectedCategory, setSelectedCategory, categories } = useOutletContext() || {};
  const [cart, setCart] = useState({});

  const params = useMemo(() => {
    const p = {};
    if (search?.trim()) p.search = search.trim();
    if (selectedCategory && categories?.some((c) => c._id === selectedCategory)) p.category = selectedCategory;
    return p;
  }, [search, selectedCategory, categories]);

  const { data: items = [], loading } = useFetch(
    () => getMenuItems(params),
    [params.search, params.category]
  );

  const itemCountByCategory = useMemo(() => {
    const map = { all: items.length };
    items.forEach((i) => {
      const id = i.category?._id ?? i.category;
      if (id) map[id] = (map[id] || 0) + 1;
    });
    return map;
  }, [items]);

  const onAdd = (item) => {
    setCart((prev) => ({
      ...prev,
      [item._id]: (prev[item._id] || 0) + 1,
    }));
  };

  const onRemove = (item) => {
    setCart((prev) => {
      const n = (prev[item._id] || 0) - 1;
      if (n <= 0) {
        const next = { ...prev };
        delete next[item._id];
        return next;
      }
      return { ...prev, [item._id]: n };
    });
  };

  return (
    <div>
      <CategoryFilter
        categories={categories}
        selectedId={selectedCategory}
        onSelect={setSelectedCategory}
        itemCounts={itemCountByCategory}
      />
      {loading ? (
        <div className="text-slate-400 py-12 text-center">Loading menu...</div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {items.map((item) => (
            <MenuCard
              key={item._id}
              item={item}
              quantity={cart[item._id] || 0}
              onAdd={onAdd}
              onRemove={onRemove}
            />
          ))}
        </div>
      )}
      {!loading && items.length === 0 && (
        <div className="text-slate-400 py-12 text-center">No products found. Add categories and items from admin.</div>
      )}
    </div>
  );
}
