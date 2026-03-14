import { Search } from 'lucide-react';

export default function SearchBar({ value, onChange, placeholder = 'Search product here...' }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        <input
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-12 pr-4 py-3 rounded-xl bg-slate-700/50 border border-slate-600 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#22c55e] focus:border-transparent"
        />
      </div>
      <button
        type="button"
        className="px-6 py-3 rounded-xl bg-[#22c55e] text-white font-semibold hover:bg-[#16a34a] transition-colors shrink-0"
      >
        SEARCH
      </button>
    </div>
  );
}
