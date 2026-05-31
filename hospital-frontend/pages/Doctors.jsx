import React, { useState } from "react";

function Doctors() {
  // Mock data for demonstration
  const [doctors, setDoctors] = useState([
    { id: "DOC001", name: "Dr. Albert Einstone", specialty: "Cardiology", email: "albert.e@hospital.com", phone: "+250 788 123 456", status: "Available" },
    { id: "DOC002", name: "Dr. Sarah Jenkins", specialty: "Pediatrics", email: "sarah.j@hospital.com", phone: "+250 788 654 321", status: "On Duty" },
    { id: "DOC003", name: "Dr. David Kamanzi", specialty: "Neurology", email: "david.k@hospital.com", phone: "+250 789 999 888", status: "On Leave" },
    { id: "DOC004", name: "Dr. Grace Uwase", specialty: "General Surgery", email: "grace.u@hospital.com", phone: "+250 783 111 222", status: "Available" },
  ]);

  const [searchTerm, setSearchTerm] = useState("");

  const filteredDoctors = doctors.filter((doc) =>
    doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doc.specialty.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      
      {/* 1. PAGE HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Doctors Management</h1>
          <p className="text-sm text-slate-500 mt-1">Manage medical staff rosters, specialties, and real-time availability.</p>
        </div>
        <button className="inline-flex items-center justify-center bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm px-4 py-2.5 rounded-xl shadow-md shadow-teal-600/10 transition-all active:scale-[0.98]">
          ➕ Add New Doctor
        </button>
      </div>

      {/* 2. QUICK STATS CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/60">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Doctors</p>
          <p className="text-2xl font-extrabold text-slate-800 mt-1">{doctors.length}</p>
        </div>
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/60">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Available Now</p>
          <p className="text-2xl font-extrabold text-emerald-600 mt-1">
            {doctors.filter(d => d.status === "Available").length}
          </p>
        </div>
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/60">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">On Duty</p>
          <p className="text-2xl font-extrabold text-teal-600 mt-1">
            {doctors.filter(d => d.status === "On Duty").length}
          </p>
        </div>
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/60">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">On Leave</p>
          <p className="text-2xl font-extrabold text-amber-600 mt-1">
            {doctors.filter(d => d.status === "On Leave").length}
          </p>
        </div>
      </div>

      {/* 3. FILTERS & SEARCH BAR */}
      <div className="flex items-center bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 max-w-md focus-within:border-teal-500 focus-within:ring-4 focus-within:ring-teal-500/10 transition-all">
        <span className="text-slate-400 mr-2 text-lg">🔍</span>
        <input
          type="text"
          placeholder="Search by name or specialty..."
          className="w-full bg-transparent border-none text-sm text-slate-800 placeholder-slate-400 focus:outline-none"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* 4. DATA TABLE */}
      <div className="border border-slate-200 rounded-xl overflow-hidden shadow-sm bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/70 border-b border-slate-200 text-xs font-bold text-slate-500 uppercase tracking-wider">
                <th className="py-3.5 px-4">ID</th>
                <th className="py-3.5 px-4">Doctor Info</th>
                <th className="py-3.5 px-4">Specialty</th>
                <th className="py-3.5 px-4">Contact</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm text-slate-700">
              {filteredDoctors.length > 0 ? (
                filteredDoctors.map((doc) => (
                  <tr key={doc.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-4 px-4 font-mono text-xs text-slate-500 font-bold">{doc.id}</td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-teal-50 text-teal-700 font-bold flex items-center justify-center text-xs">
                          {doc.name.split(" ").pop().charAt(0)}
                        </div>
                        <div className="font-semibold text-slate-900">{doc.name}</div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="bg-slate-100 text-slate-800 text-xs font-semibold px-2.5 py-1 rounded-md">
                        {doc.specialty}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="text-xs space-y-0.5">
                        <p className="text-slate-500">{doc.email}</p>
                        <p className="text-slate-400 font-medium">{doc.phone}</p>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full ${
                        doc.status === "Available" ? "bg-emerald-50 text-emerald-700" :
                        doc.status === "On Duty" ? "bg-teal-50 text-teal-700" :
                        "bg-amber-50 text-amber-700"
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${
                          doc.status === "Available" ? "bg-emerald-500" :
                          doc.status === "On Duty" ? "bg-teal-500" :
                          "bg-amber-500"
                        }`}></span>
                        {doc.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <div className="inline-flex gap-2">
                        <button className="p-1.5 text-slate-400 hover:text-teal-600 hover:bg-teal-50 rounded-lg transition-colors" title="Edit">
                          📝
                        </button>
                        <button className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors" title="Delete">
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center py-12 text-sm text-slate-400 font-medium bg-slate-50/30">
                    No matching doctors found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

export default Doctors;