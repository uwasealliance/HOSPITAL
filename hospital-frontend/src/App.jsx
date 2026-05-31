import React, { useState } from 'react';

export default function App() {
  const [authStage, setAuthStage] = useState('register');
  const [registeredUser, setRegisteredUser] = useState(null);
  
  const [registerForm, setRegisterForm] = useState({
    fullName: '',
    email: '',
    password: '',
    role: 'Staff'
  });

  const [loginForm, setLoginForm] = useState({
    email: '',
    password: ''
  });

  const [loginError, setLoginError] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('All');

  const handleRegisterInput = (e) => {
    const { name, value } = e.target;
    setRegisterForm(prev => ({ ...prev, [name]: value }));
  };

  const handleLoginInput = (e) => {
    const { name, value } = e.target;
    setLoginForm(prev => ({ ...prev, [name]: value }));
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    if (registerForm.fullName && registerForm.email && registerForm.password) {
      setRegisteredUser({ ...registerForm });
      setLoginForm({ email: registerForm.email, password: '' });
      setLoginError('');
      setAuthStage('login');
    }
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (registeredUser && loginForm.email === registeredUser.email && loginForm.password === registeredUser.password) {
      setAuthStage('dashboard');
      setLoginError('');
    } else {
      setLoginError('Invalid institutional email or password reference.');
    }
  };

  const handleLogout = () => {
    setLoginForm({ email: registeredUser?.email || '', password: '' });
    setLoginError('');
    setAuthStage('login');
  };

  const stats = [
    { label: 'Active Doctors', count: '142+', icon: '🩺' },
    { label: 'Available Beds', count: '89', icon: '🛏️' },
    { label: 'Operations Today', count: '34', icon: '⚡' },
    { label: 'Satisfied Patients', count: '98.4%', icon: '😊' }
  ];

  const departments = [
    { 
      name: 'Cardiology', 
      image: 'https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?auto=format&fit=crop&w=600&q=80',
      head: 'Dr. Sarah Jenkins',
      status: 'Open'
    },
    { 
      name: 'Pediatrics', 
      image: 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&w=600&q=80',
      head: 'Dr. Michael Chang',
      status: 'Open'
    },
    { 
      name: 'Neurology', 
      image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=600&q=80',
      head: 'Dr. Elena Rostova',
      status: 'Emergency Only'
    },
    { 
      name: 'Orthopedics', 
      image: 'https://images.unsplash.com/photo-1579684389782-64d84b5e901a?auto=format&fit=crop&w=600&q=80',
      head: 'Dr. David Kim',
      status: 'Open'
    }
  ];

  const recentAppointments = [
    { id: 'APT-9041', patient: 'Alice Johnson', doctor: 'Dr. Jenkins', time: '10:30 AM', status: 'Confirmed' },
    { id: 'APT-8832', patient: 'Robert Lee', doctor: 'Dr. Kim', time: '11:15 AM', status: 'In Progress' },
    { id: 'APT-7611', patient: 'Emma Watson', doctor: 'Dr. Chang', time: '01:00 PM', status: 'Pending' }
  ];

  const filteredDepartments = selectedDepartment === 'All' 
    ? departments 
    : departments.filter(d => d.name === selectedDepartment);

  if (authStage === 'register') {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col md:flex-row relative overflow-hidden font-sans">
        <div className="hidden md:flex md:w-1/2 relative bg-indigo-950 items-center justify-center p-12 overflow-hidden">
          <div className="absolute inset-0 opacity-20 mix-blend-overlay">
            <img 
              src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80" 
              className="w-full h-full object-cover"
              alt="Hospital administration"
            />
          </div>
          <div className="relative z-10 max-w-md">
            <div className="inline-flex bg-blue-600 text-white p-3 rounded-2xl text-2xl font-bold shadow-lg mb-6">➕</div>
            <h1 className="text-4xl font-extrabold text-white tracking-tight leading-tight mb-4">
              HOSPITAL <br />
              <span className="text-blue-400">MANAGEMENT</span> SYSTEM
            </h1>
            <p className="text-slate-300 text-base leading-relaxed">
              Welcome to the central clinical administration portal. Register your credentials to access live shift tracking, operational emergency queues, and secure patient registers.
            </p>
          </div>
          <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-blue-600 rounded-full blur-3xl opacity-20"></div>
        </div>

        <div className="w-full md:w-1/2 flex items-center justify-center p-6 sm:p-12 md:p-16 bg-slate-950">
          <div className="w-full max-w-md">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white tracking-tight">Create System Account</h2>
              <p className="text-sm text-slate-400 mt-1">Provide your verified hospital administrative details below.</p>
            </div>

            <form onSubmit={handleRegisterSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Full Name</label>
                <input 
                  type="text" 
                  name="fullName"
                  value={registerForm.fullName}
                  onChange={handleRegisterInput}
                  required
                  placeholder="John Doe"
                  className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 font-medium transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Hospital Email</label>
                <input 
                  type="email" 
                  name="email"
                  value={registerForm.email}
                  onChange={handleRegisterInput}
                  required
                  placeholder="j.doe@medical-hub.com"
                  className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 font-medium transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Account Password</label>
                <input 
                  type="password" 
                  name="password"
                  value={registerForm.password}
                  onChange={handleRegisterInput}
                  required
                  placeholder="••••••••"
                  className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 font-medium transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Institutional Role</label>
                <select 
                  name="role"
                  value={registerForm.role}
                  onChange={handleRegisterInput}
                  className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-blue-500 font-medium transition-colors appearance-none"
                >
                  <option value="Staff">Clinical Staff</option>
                  <option value="Doctor">Medical Practitioner / Doctor</option>
                  <option value="Admin">System Administrator</option>
                </select>
              </div>

              <button 
                type="submit" 
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-blue-600/20 transition-all transform active:scale-[0.98] mt-2 text-sm"
              >
                Register Account
              </button>
            </form>
            
            <p className="text-sm text-slate-400 mt-6 text-center">
              Already have an account?{' '}
              <button onClick={() => setAuthStage('login')} className="text-blue-500 hover:underline font-semibold">
                Log In here
              </button>
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (authStage === 'login') {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col md:flex-row relative overflow-hidden font-sans">
        <div className="hidden md:flex md:w-1/2 relative bg-indigo-950 items-center justify-center p-12 overflow-hidden">
          <div className="absolute inset-0 opacity-20 mix-blend-overlay">
            <img 
              src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80" 
              className="w-full h-full object-cover"
              alt="Hospital administration"
            />
          </div>
          <div className="relative z-10 max-w-md">
            <div className="inline-flex bg-blue-600 text-white p-3 rounded-2xl text-2xl font-bold shadow-lg mb-6">➕</div>
            <h1 className="text-4xl font-extrabold text-white tracking-tight leading-tight mb-4">
              HOSPITAL <br />
              <span className="text-blue-400">MANAGEMENT</span> SYSTEM
            </h1>
            <p className="text-slate-300 text-base leading-relaxed">
              Verify your system clearance levels. Enter your registered administrative email and passkey securely to establish an operational system socket.
            </p>
          </div>
          <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-blue-600 rounded-full blur-3xl opacity-20"></div>
        </div>

        <div className="w-full md:w-1/2 flex items-center justify-center p-6 sm:p-12 md:p-16 bg-slate-950">
          <div className="w-full max-w-md">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white tracking-tight">System Gateway Login</h2>
              <p className="text-sm text-slate-400 mt-1">Authenticate using your newly established credentials.</p>
            </div>

            {loginError && (
              <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold">
                ⚠️ {loginError}
              </div>
            )}

            <form onSubmit={handleLoginSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Hospital Email</label>
                <input 
                  type="email" 
                  name="email"
                  value={loginForm.email}
                  onChange={handleLoginInput}
                  required
                  placeholder="j.doe@medical-hub.com"
                  className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 font-medium transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Account Password</label>
                <input 
                  type="password" 
                  name="password"
                  value={loginForm.password}
                  onChange={handleLoginInput}
                  required
                  placeholder="••••••••"
                  className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 font-medium transition-colors"
                />
              </div>

              <button 
                type="submit" 
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-blue-600/20 transition-all transform active:scale-[0.98] mt-2 text-sm"
              >
                Verify & Enter Dashboard
              </button>
            </form>
            
            <p className="text-sm text-slate-400 mt-6 text-center">
              New to the facility staff?{' '}
              <button onClick={() => setAuthStage('register')} className="text-blue-500 hover:underline font-semibold">
                Register an account here
              </button>
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      <nav className="border-b border-slate-200 bg-white/90 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 text-white p-2 rounded-xl text-xl font-bold shadow-md shadow-blue-200">➕</div>
            <span className="text-xl font-black tracking-tight text-slate-900">
              HOSPITAL <span className="text-blue-600">MANAGEMENT</span> System
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600">
            <a href="#dashboard" className="text-blue-600">Dashboard</a>
            <a href="#departments" className="hover:text-blue-600 transition-colors">Departments</a>
            <a href="#appointments" className="hover:text-blue-600 transition-colors">Appointments</a>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-slate-900">{registeredUser?.fullName || 'Clinical Admin'}</p>
              <p className="text-xs text-emerald-600 font-medium flex items-center gap-1 justify-end">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> {registeredUser?.role || 'Staff'} Hub
              </p>
            </div>
            
            <button 
              onClick={handleLogout}
              className="bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 text-xs font-bold px-4 py-2 rounded-xl transition-all shadow-sm flex items-center gap-1.5"
            >
              <span>🚪</span> Sign Out
            </button>
          </div>
        </div>
      </nav>

      <header id="dashboard" className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 mix-blend-overlay">
          <img 
            src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1920&q=80" 
            className="w-full h-full object-cover"
            alt="Hospital Layout"
          />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <span className="bg-blue-500/20 text-blue-300 border border-blue-500/30 text-xs px-3 py-1.5 rounded-full font-semibold uppercase tracking-wider">
              Centralized Healthcare Dashboard
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mt-4 mb-6 leading-tight">
              Streamline Operations, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-300">
                Elevate Patient Care.
              </span>
            </h1>
            <p className="text-slate-300 text-lg max-w-xl mb-8 leading-relaxed">
              Access real-time medical staff availability, schedule complex patient appointments, manage operational department status queues, and track facility occupancy parameters.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3.5 rounded-xl font-bold shadow-lg shadow-blue-600/30 transition-all transform active:scale-95">
                Register New Patient
              </button>
              <button className="bg-slate-800/80 hover:bg-slate-800 border border-slate-700 text-white px-6 py-3.5 rounded-xl font-bold transition-all">
                View On-Duty Rota
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-500 opacity-30 blur-xl"></div>
            <img 
              src="https://images.unsplash.com/photo-1586773860418-d3b3de97e663?auto=format&fit=crop&w=800&q=80" 
              className="rounded-2xl shadow-2xl border border-white/10 object-cover w-full h-[350px] relative z-10"
              alt="Medical facility preview"
            />
          </div>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white p-5 md:p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{stat.label}</p>
                <p className="text-2xl md:text-3xl font-black text-slate-900 mt-1">{stat.count}</p>
              </div>
              <div className="text-3xl md:text-4xl p-3 bg-slate-50 rounded-xl">{stat.icon}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="departments" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-black text-slate-900">Medical Departments</h2>
            <p className="text-slate-500 text-sm">Filter and monitor ongoing clinical shifts and heads of staff.</p>
          </div>
          
          <div className="flex flex-wrap gap-2 bg-slate-200/60 p-1 rounded-xl self-start">
            {['All', 'Cardiology', 'Pediatrics', 'Neurology', 'Orthopedics'].map((tab) => (
              <button
                key={tab}
                onClick={() => setSelectedDepartment(tab)}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
                  selectedDepartment === tab 
                    ? 'bg-white text-blue-600 shadow-sm' 
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredDepartments.map((dept, index) => (
            <div key={index} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow group">
              <div className="h-44 relative overflow-hidden">
                <img 
                  src={dept.image} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  alt={dept.name}
                />
                <div className="absolute top-3 right-3">
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full border backdrop-blur-md ${
                    dept.status === 'Open' 
                      ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-600' 
                      : 'bg-amber-500/10 border-amber-500/20 text-amber-600'
                  }`}>
                    ● {dept.status}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-slate-900 mb-1">{dept.name} Department</h3>
                <p className="text-xs font-medium text-slate-400 uppercase tracking-wide">Director</p>
                <p className="text-sm font-semibold text-slate-700">{dept.head}</p>
                <button className="w-full mt-4 bg-slate-50 hover:bg-blue-50 text-slate-600 hover:text-blue-600 border border-slate-200 hover:border-blue-200 transition-colors py-2 rounded-xl text-xs font-bold">
                  Manage Roster
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="appointments" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Live Appointment Queues</h2>
              <p className="text-xs text-slate-400 mt-0.5">Real-time scheduling index across operational hubs.</p>
            </div>
            <button className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-colors self-start">
              + Schedule Appointment
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  <th className="p-4 pl-6">ID Reference</th>
                  <th className="p-4">Patient Identity</th>
                  <th className="p-4">Assigned Specialist</th>
                  <th className="p-4">Time Window</th>
                  <th className="p-4 pr-6 text-right">Status Flag</th>
                </tr>
              </thead>
              <tbody className="text-sm divide-y divide-slate-200 font-medium text-slate-700">
                {recentAppointments.map((apt, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-4 pl-6 font-mono text-xs text-slate-400">{apt.id}</td>
                    <td className="p-4 font-bold text-slate-900">{apt.patient}</td>
                    <td className="p-4">{apt.doctor}</td>
                    <td className="p-4 text-slate-500">{apt.time}</td>
                    <td className="p-4 pr-6 text-right">
                      <span className={`inline-block text-xs font-bold px-2.5 py-1 rounded-lg ${
                        apt.status === 'Confirmed' ? 'bg-blue-50 text-blue-600' :
                        apt.status === 'In Progress' ? 'bg-amber-50 text-amber-600' :
                        'bg-slate-100 text-slate-500'
                      }`}>
                        {apt.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white py-8 text-center text-xs font-bold text-slate-400 tracking-wide uppercase">
        <p>© {new Date().getFullYear()} HOSPITAL-MANAGMENT-SYSTEM. All Rights Reserved.</p>
      </footer>
    </div>
  );
}