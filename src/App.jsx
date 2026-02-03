import React from 'react';
import { Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from './redux/slices/authSlice';
import AdminProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import AddProduct from './pages/AddProduct';
import Orders from './pages/Orders';
import Settings from './pages/Settings';
import {
  LayoutDashboard,
  Package,
  LogOut,
  Bell,
  Search,
  UserCircle,
  Loader2,
  PlusCircle,
  ShoppingCart,
  Settings as SettingsIcon
} from 'lucide-react';

const App = () => {
  const { admin, loading } = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const location = useLocation();

  if (loading) {
    return <div className="h-screen flex items-center justify-center bg-slate-50"><Loader2 className="animate-spin text-indigo-600" size={48} /></div>;
  }

  if (!admin && location.pathname !== '/login' && location.pathname !== '/signup') {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Sidebar */}
      {admin && location.pathname !== '/login' && (
        <aside className="w-80 bg-white border-r border-slate-100 p-8 flex flex-col hidden lg:flex">
          <div className="mb-10 flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-100">
              <Package size={22} />
            </div>
            <span className="text-xl font-black italic tracking-tighter">QUANTUM IMS</span>
          </div>

          <nav className="flex-1 space-y-2">
            <Link
              to="/dashboard"
              className={`flex items-center gap-4 px-6 py-4 rounded-2xl font-bold transition-all ${location.pathname === '/dashboard' ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100' : 'text-slate-400 hover:bg-slate-50 hover:text-slate-900'}`}
            >
              <LayoutDashboard size={20} /> Dashboard
            </Link>
            <Link
              to="/products"
              className={`flex items-center gap-4 px-6 py-4 rounded-2xl font-bold transition-all ${location.pathname === '/products' ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100' : 'text-slate-400 hover:bg-slate-50 hover:text-slate-900'}`}
            >
              <Package size={20} /> Inventory
            </Link>
            <Link
              to="/add-product"
              className={`flex items-center gap-4 px-6 py-4 rounded-2xl font-bold transition-all ${location.pathname === '/add-product' ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100' : 'text-slate-400 hover:bg-slate-50 hover:text-slate-900'}`}
            >
              <PlusCircle size={20} /> Add Product
            </Link>
            <Link
              to="/orders"
              className={`flex items-center gap-4 px-6 py-4 rounded-2xl font-bold transition-all ${location.pathname === '/orders' ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100' : 'text-slate-400 hover:bg-slate-50 hover:text-slate-900'}`}
            >
              <ShoppingCart size={20} /> Orders
            </Link>
            <Link
              to="/settings"
              className={`flex items-center gap-4 px-6 py-4 rounded-2xl font-bold transition-all ${location.pathname === '/settings' ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100' : 'text-slate-400 hover:bg-slate-50 hover:text-slate-900'}`}
            >
              <SettingsIcon size={20} /> Settings
            </Link>
          </nav>

          <button
            onClick={() => dispatch(logout())}
            className="flex items-center gap-4 px-6 py-4 rounded-2xl font-bold text-rose-500 hover:bg-rose-50 transition-all"
          >
            <LogOut size={20} /> Sign Out
          </button>
        </aside>
      )}

      <main className="flex-1 overflow-y-auto">
        {/* Header */}
        {admin && location.pathname !== '/login' && (
          <header className="h-24 bg-white/80 backdrop-blur-md border-b border-slate-100 flex items-center justify-between px-12 sticky top-0 z-10">
            <div className="relative w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
              <input
                type="text"
                placeholder="Global Search..."
                className="w-full pl-12 pr-4 py-3 bg-slate-50 border-transparent rounded-2xl text-sm focus:bg-white focus:ring-2 focus:ring-indigo-600 outline-none transition-all"
              />
            </div>

            <div className="flex items-center gap-6">
              <button className="relative w-12 h-12 flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:bg-slate-50 rounded-2xl transition-all">
                <Bell size={20} />
                <span className="absolute top-3 right-3 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
              </button>
              <div className="flex items-center gap-4 pl-6 border-l border-slate-100">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-black">{admin.name}</p>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{admin.role}</p>
                </div>
                <UserCircle size={40} className="text-slate-200" />
              </div>
            </div>
          </header>
        )}

        <div className={admin && location.pathname !== '/login' && location.pathname !== '/signup' ? "p-12" : ""}>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route element={<AdminProtectedRoute />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/products" element={<Products />} />
                <Route path="/add-product" element={<AddProduct />} />
                <Route path="/orders" element={<Orders />} />
                <Route path="/settings" element={<Settings />} />
            </Route>
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </div>
      </main>
    </div>
  );
};

export default App;
