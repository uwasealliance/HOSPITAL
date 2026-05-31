import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");

const submitHandler = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch(
      "http://localhost:3000/api/users/auth/register",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullname,
          email,
          password,
        }),
      }
    );

    const data = await response.json();

    if (response.ok) {
      setMessage("Registration Successful");

      setTimeout(() => {
        navigate("/");
      }, 1000);
    } else {
      setMessage(data.message);
    }
  } catch (error) {
    setMessage("Server Error");
  }
};

{
  message && (
    <p className="text-center mb-4 text-red-500">
      {message}
    </p>
  );
}


  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 antialiased">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl border border-slate-200 shadow-xl shadow-slate-100/50">
        
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-teal-50 text-teal-600 mb-3 text-2xl shadow-inner">
            🏥
          </div>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Create Account
          </h2>
          <p className="text-sm text-slate-500 mt-2">
            Register to join the hospital management platform
          </p>
        </div>

        <form onSubmit={submitHandler} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Full Name
            </label>
            <input
              type="text"
              placeholder="Dr. John Doe"
              className="w-full border border-slate-200 rounded-xl p-3 text-slate-800 bg-slate-50/50 placeholder-slate-400 focus:outline-none focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/10 transition-all"
              value={fullname}
              onChange={(e) => setFullname(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              placeholder="name@hospital.com"
              className="w-full border border-slate-200 rounded-xl p-3 text-slate-800 bg-slate-50/50 placeholder-slate-400 focus:outline-none focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/10 transition-all"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full border border-slate-200 rounded-xl p-3 text-slate-800 bg-slate-50/50 placeholder-slate-400 focus:outline-none focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/10 transition-all"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold p-3 rounded-xl shadow-md shadow-teal-600/10 transition-all duration-200 active:scale-[0.98]"
          >
            Register
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          Already have an account?
          <Link
            to="/"
            className="text-teal-600 font-semibold ml-1.5 hover:text-teal-700 hover:underline transition-colors"
          >
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Register;