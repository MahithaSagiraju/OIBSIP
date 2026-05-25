import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingBag, Users, BarChart3, LogOut, Pizza } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const links = [
  { to: '/admin', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { to: '/admin/inventory', icon: Package, label: 'Inventory' },
  { to: '/admin/orders', icon: ShoppingBag, label: 'Orders' },
  { to: '/admin/users', icon: Users, label: 'Users' },
  { to: '/admin/analytics', icon: BarChart3, label: 'Analytics' },
];

const AdminSidebar = () => {
  const { logoutAdmin } = useAuth();
  return (
    <aside className="w-64 min-h-screen bg-card border-r border-white/10 p-6 hidden lg:flex flex-col">
      <div className="flex items-center gap-2 mb-10">
        <Pizza className="w-8 h-8 text-primary" />
        <span className="text-lg font-bold gradient-text">Admin Panel</span>
      </div>
      <nav className="flex-1 space-y-2">
        {links.map(({ to, icon: Icon, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${isActive ? 'bg-primary text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'}`
            }
          >
            <Icon className="w-5 h-5" /> {label}
          </NavLink>
        ))}
      </nav>
      <button onClick={logoutAdmin} className="flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-white/5 rounded-xl transition-all mt-auto">
        <LogOut className="w-5 h-5" /> Logout
      </button>
    </aside>
  );
};

export default AdminSidebar;
