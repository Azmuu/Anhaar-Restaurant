import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutGrid,
  UtensilsCrossed,
  Calendar,
  Truck,
  BarChart3,
  Settings,
  LogOut,
  ShoppingCart,
  Fish,
  ShoppingBasket,
  Apple,
  Leaf,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const navItems = [
  { to: '/', icon: LayoutGrid, label: 'Menu' },
  { to: '/tables', icon: UtensilsCrossed, label: 'Table Services' },
  { to: '/reservations', icon: Calendar, label: 'Reservation' },
  { to: '/delivery', icon: Truck, label: 'Delivery' },
  { to: '/accounting', icon: BarChart3, label: 'Accounting' },
  { to: '/settings', icon: Settings, label: 'Settings' },
];

const categoryIcons = {
  'all': ShoppingCart,
  'fish': Fish,
  'grocery': ShoppingBasket,
  'fruits': Apple,
  'vegetables': Leaf,
};

export default function Sidebar({ categories = [], selectedCategory, onSelectCategory }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const displayCategories = [
    { id: 'all', name: 'All products', slug: 'all' },
    ...(categories.length ? categories : [
      { id: 'fish', name: 'Fish & seafood', slug: 'fish' },
      { id: 'grocery', name: 'Grocery', slug: 'grocery' },
      { id: 'fruits', name: 'Fruits', slug: 'fruits' },
      { id: 'nuts', name: 'Dried fruits & nuts', slug: 'nuts' },
    ]),
  ];

  return (
    <aside className="w-64 min-h-screen bg-white border-r border-gray-200 flex flex-col shrink-0">
      {/* Brand */}
      <div className="p-4 flex items-center gap-3 border-b border-gray-100">
        <div className="w-10 h-10 rounded-full bg-[#22c55e] flex items-center justify-center text-white font-bold text-sm">
          AR
        </div>
        <span className="font-bold text-[#22c55e] text-lg">ANHAAR POS</span>
      </div>

      {/* Main nav: Menu, Table Services, etc. */}
      <nav className="p-3 space-y-1">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                isActive
                  ? 'bg-[#22c55e] text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`
            }
          >
            <Icon className="w-5 h-5 shrink-0" />
            <span className="font-medium">{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Category filters (POS 3.0 style) */}
      <div className="px-3 py-2 border-t border-gray-100">
        <p className="text-xs font-medium text-gray-500 uppercase tracking-wider px-4 mb-2">
          Categories
        </p>
        <div className="space-y-1">
          {displayCategories.map((cat) => {
            const Icon = categoryIcons[cat.slug] || LayoutGrid;
            const isAll = cat.slug === 'all' || !cat._id;
            const isActive = isAll ? !selectedCategory : (selectedCategory === (cat._id || cat.slug));
            return (
              <button
                key={cat._id || cat.id || cat.slug}
                type="button"
                onClick={() => onSelectCategory?.(isAll ? null : (cat._id || cat.slug))}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-left ${
                  isActive ? 'bg-[#22c55e] text-white' : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" />
                <span className="font-medium">{cat.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* User section */}
      {user && (
        <div className="mt-auto p-3 border-t border-gray-100 space-y-1">
          <div className="flex items-center gap-3 px-4 py-2">
            <div className="w-9 h-9 rounded-full bg-[#22c55e] flex items-center justify-center text-white text-sm font-medium">
              {user.name?.slice(0, 2).toUpperCase() || 'U'}
            </div>
            <div className="min-w-0">
              <p className="font-medium text-gray-800 truncate">{user.name}</p>
              <p className="text-xs text-gray-500 capitalize">{user.role}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-red-50 hover:text-red-600 transition-colors"
          >
            <LogOut className="w-5 h-5 shrink-0" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      )}
    </aside>
  );
}
