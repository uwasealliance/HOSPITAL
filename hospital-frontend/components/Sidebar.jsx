import React from "react";
import { Link, useLocation } from "react-router-dom";

function Sidebar() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const navigationItems = [
    { name: "Dashboard", path: "/dashboard", icon: "📊" },
    { name: "Patients", path: "/patients", icon: "👥" },
    { name: "Doctors", path: "/doctors", icon: "🩺" },
    { name: "Appointments", path: "/appointments", icon: "📅" },
    { name: "Departments", path: "/departments", icon: "🏢" },
    { name: "Bills & Invoices", path: "/bills", icon: "💳" },
    { name: "User Management", path: "/users", icon: "⚙️" },
  ];

  return (
    <aside className="w-64 bg-slate-950 text-slate-100 flex flex-col h-screen sticky top-0 border-r border-slate-900 shadow-xl select-none shrink-0">
      
      <div className="h-16 flex items-center gap-2 px-6 border-b border-slate-900 bg-slate-950">
        <span className="text-2xl">🏥</span>
        <div className="flex flex-col">
          <span className="text-sm font-black tracking-wider text-teal-400 uppercase leading-none">
            CareStream
          </span>
          <span className="text-[10px] text-slate-500 font-semibold tracking-widest uppercase mt-0.5">
            Hospital OS
          </span>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto custom-scrollbar">
        <p className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">
          Main Menu
        </p>
        
        {navigationItems.map((item) => {
          const active = isActive(item.path);
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-150 group ${
                active
                  ? "bg-teal-600 text-white shadow-lg shadow-teal-600/10"
                  : "text-slate-400 hover:bg-slate-900 hover:text-slate-200"
              }`}
            >
              <span className={`text-base transition-transform duration-150 group-hover:scale-110 ${
                active ? "scale-100" : "opacity-70 group-hover:opacity-100"
              }`}>
                {item.icon}
              </span>
              <span className="truncate">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-900 bg-slate-950/50">
        <div className="flex items-center gap-3 px-2 py-1 bg-slate-900/40 rounded-xl border border-slate-900">
          <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-sm shadow-emerald-500/50"></div>
          <div className="flex-1 min-w-0">
            <p className="text-[11px] font-bold text-slate-400 tracking-wide uppercase">
              Server Status
            </p>
            <p className="text-[10px] text-slate-500 font-medium truncate">
              Connected to Production
            </p>
          </div>
        </div>
      </div>

    </aside>
  );
}

export default Sidebar;