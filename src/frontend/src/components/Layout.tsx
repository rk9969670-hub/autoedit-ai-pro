import {
  LayoutDashboard,
  LogOut,
  Menu,
  Plus,
  Settings,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

const navItems = [
  {
    to: "/dashboard",
    icon: <LayoutDashboard className="w-5 h-5" />,
    label: "Dashboard",
  },
  { to: "/upload", icon: <Plus className="w-5 h-5" />, label: "New Project" },
  { to: "/pricing", icon: <Zap className="w-5 h-5" />, label: "Upgrade" },
  { to: "/admin", icon: <ShieldCheck className="w-5 h-5" />, label: "Admin" },
  {
    to: "/settings",
    icon: <Settings className="w-5 h-5" />,
    label: "Settings",
  },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const { clear } = useInternetIdentity();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    clear();
    navigate("/");
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="p-6 border-b border-white/5">
        <Link to="/" className="flex items-center gap-2">
          <img
            src="/assets/generated/logo-transparent.dim_200x200.png"
            alt="logo"
            className="w-8 h-8 rounded-xl"
          />
          <span className="font-bold text-sm">AutoEdit AI Pro</span>
        </Link>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            onClick={() => setMobileOpen(false)}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
              location.pathname === item.to
                ? "bg-purple-500/20 text-purple-300 shadow-[inset_0_0_20px_rgba(124,58,237,0.1)]"
                : "text-gray-400 hover:text-white hover:bg-white/5"
            }`}
          >
            {item.icon}
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="p-4 border-t border-white/5">
        <button
          type="button"
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-400 hover:text-red-400 hover:bg-red-500/5 transition-all w-full"
        >
          <LogOut className="w-5 h-5" /> Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#070A12] text-white flex">
      <aside className="hidden lg:flex flex-col w-60 border-r border-white/5 bg-[#0B1020]/50 flex-shrink-0 sticky top-0 h-screen">
        <SidebarContent />
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            className="absolute inset-0 bg-black/60 backdrop-blur-sm w-full cursor-default"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="absolute left-0 top-0 h-full w-64 bg-[#0B1020] border-r border-white/5">
            <SidebarContent />
          </aside>
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0">
        <div className="lg:hidden flex items-center justify-between px-4 py-3 border-b border-white/5 bg-[#070A12]/80 backdrop-blur-xl sticky top-0 z-40">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="p-2 rounded-xl bg-white/5"
          >
            <Menu className="w-5 h-5" />
          </button>
          <span className="font-semibold text-sm">AutoEdit AI Pro</span>
          <div className="w-9" />
        </div>
        <main className="flex-1 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
