import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  TrendingUp, 
  ShoppingCart, 
  Package,
  Users,
  Settings,
  BarChart3,
  X
} from 'lucide-react';

const Sidebar = ({ open, mode, isMobile, onClose }) => {
  const location = useLocation();

  const menuItems = [
    {
      label: 'Dashboard',
      icon: LayoutDashboard,
      path: '/dashboard',
      exact: true
    },
    {
      label: 'Sales',
      icon: TrendingUp,
      path: '/dashboard/sales'
    },
    {
      label: 'Orders',
      icon: ShoppingCart,
      path: '/dashboard/orders'
    },
    {
      label: 'Inventory',
      icon: Package,
      path: '/dashboard/inventory'
    },
    {
      label: 'Analytics',
      icon: BarChart3,
      path: '/dashboard/analytics'
    },
    {
      label: 'Customers',
      icon: Users,
      path: '/dashboard/customers'
    },
    {
      label: 'Settings',
      icon: Settings,
      path: '/dashboard/settings'
    }
  ];

  const isActive = (path, exact = false) => {
    if (exact) {
      return location.pathname === path;
    }
    return location.pathname.startsWith(path);
  };

  if (!open) return null;

  return (
    <>
      <div
        className={`
          fixed top-0 left-0 h-full bg-white border-r border-slate-200 shadow-lg z-40
          transition-all duration-300 ease-in-out
          ${mode === 'mini' && !isMobile ? 'w-20' : 'w-280'}
          ${isMobile && open ? 'w-280' : ''}
        `}
        style={{ width: mode === 'mini' && !isMobile ? '80px' : '280px' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-200">
          {(mode === 'full' || isMobile) && (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
                <LayoutDashboard className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-xl text-slate-800">AdminPanel</h1>
                <p className="text-xs text-slate-500">Management System</p>
              </div>
            </div>
          )}
          
          {mode === 'mini' && !isMobile && (
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center mx-auto">
              <LayoutDashboard className="w-6 h-6 text-white" />
            </div>
          )}

          {isMobile && (
            <button
              onClick={onClose}
              className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-slate-600" />
            </button>
          )}
        </div>

        {/* Navigation Menu */}
        <nav className="p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path, item.exact);
            
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={isMobile ? onClose : undefined}
                className={`
                  group flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200
                  ${active 
                    ? 'bg-blue-50 text-blue-700 border border-blue-200' 
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }
                  ${mode === 'mini' && !isMobile ? 'justify-center' : ''}
                `}
              >
                <Icon className={`
                  w-5 h-5 flex-shrink-0
                  ${active ? 'text-blue-600' : 'text-slate-500 group-hover:text-slate-700'}
                `} />
                
                {(mode === 'full' || isMobile) && (
                  <span className="font-medium text-sm">
                    {item.label}
                  </span>
                )}

                {active && (mode === 'full' || isMobile) && (
                  <div className="ml-auto w-2 h-2 bg-blue-600 rounded-full"></div>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Footer */}
        {(mode === 'full' || isMobile) && (
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-200 bg-slate-50">
            <div className="text-center">
              <p className="text-xs text-slate-500">Admin Panel v1.0</p>
              <p className="text-xs text-slate-400">© 2024 Company</p>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Sidebar;