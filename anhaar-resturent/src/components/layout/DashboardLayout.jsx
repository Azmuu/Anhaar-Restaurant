import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import SearchBar from '../menu/SearchBar';
import { getCategories } from '../../services/menuService';
import { useFetch } from '../../hooks/useFetch';

export default function DashboardLayout() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const { data: categories = [] } = useFetch(getCategories, []);

  return (
    <div className="flex min-h-screen bg-[#1e293b]">
      <Sidebar
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />
      <main className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-10 bg-[#1e293b] border-b border-slate-600/50 px-6 py-4">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search by product name or code..."
          />
        </header>
        <div className="flex-1 p-6 overflow-auto">
          <Outlet context={{ search, selectedCategory, setSelectedCategory, categories }} />
        </div>
      </main>
    </div>
  );
}
