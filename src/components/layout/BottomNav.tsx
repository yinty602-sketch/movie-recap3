import { useLocation, useNavigate } from 'react-router-dom';
import { Home, Compass, Plus, Film, User } from 'lucide-react';

const navItems = [
  { path: '/', icon: Home, label: 'Home' },
  { path: '/explore', icon: Compass, label: 'Explore' },
  { path: '/create', icon: Plus, label: 'Create', special: true },
  { path: '/my-recaps', icon: Film, label: 'Recaps' },
  { path: '/profile', icon: User, label: 'Profile' },
];

export function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <nav className="absolute bottom-0 left-0 right-0 h-20 bg-[#111111]/95 backdrop-blur-xl border-t border-white/5 flex items-center justify-around px-4 z-50">
      {navItems.map((item) => {
        const Icon = item.icon;
        const active = location.pathname === item.path;

        if (item.special) {
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className="relative -mt-8 w-14 h-14 rounded-full bg-gradient-to-br from-purple-600 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/40 active:scale-95 transition-transform"
            >
              <Icon className="w-7 h-7 text-white" strokeWidth={2.5} />
            </button>
          );
        }

        return (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className="flex flex-col items-center gap-1 py-2 px-3"
          >
            <Icon
              className={`w-6 h-6 transition-colors ${
                active ? 'text-purple-400' : 'text-gray-500'
              }`}
              strokeWidth={active ? 2.5 : 2}
            />
            <span
              className={`text-[10px] font-medium ${
                active ? 'text-purple-400' : 'text-gray-500'
              }`}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
}
