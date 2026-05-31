import React from "react";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  const userString = localStorage.getItem("user");
  const user = userString ? JSON.parse(userString) : { name: "Doctor", role: "Admin" };

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-10 shadow-sm">
      
      <div className="flex items-center gap-3">
        <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse" title="System Online"></div>
        <h1 className="text-lg font-bold text-slate-800 tracking-wide uppercase">
          Hospital Management System
        </h1>
      </div>

      <div className="flex items-center gap-6">
        
        <button 
          className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-colors relative"
          aria-label="Notifications"
        >
          <span className="text-xl">🔔</span>
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full"></span>
        </button>

        <div className="h-6 w-px bg-slate-200"></div>

        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-teal-600 text-white flex items-center justify-center font-semibold text-sm shadow-inner">
            {user.name ? user.name.charAt(0).toUpperCase() : "D"}
          </div>
          <div className="hidden md:block text-left">
            <p className="text-sm font-semibold text-slate-700 leading-tight">
              {user.name}
            </p>
            <p className="text-xs text-slate-400 font-medium">
              {user.role}
            </p>
          </div>
        </div>

        <div className="h-6 w-px bg-slate-200 hidden md:block"></div>

        <button
          onClick={logout}
          className="flex items-center gap-2 text-sm font-medium text-rose-600 bg-rose-50 hover:bg-rose-100 px-4 py-2 rounded-lg border border-rose-200/40 transition-all duration-200 active:scale-95"
        >
          <span className="text-base">🚪</span>
          <span>Logout</span>
        </button>

      </div>

    </header>
  );
}

export default Navbar;