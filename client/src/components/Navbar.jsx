import React from "react";
import { Link, useNavigate } from "react-router";

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="bg-slate-900 text-white p-4 shadow-lg flex justify-between items-center px-10">
      <Link to="/" className="text-2xl font-bold tracking-tight text-blue-400">
        Event<span className="text-white">Master</span>
      </Link>

      <div className="space-x-6 flex items-center">
        <Link to="/" className="hover:text-blue-400 transition">
          אירועים
        </Link>
        {token ? (
          <>
            <Link to="/my-tickets" className="hover:text-blue-400 transition">
              הכרטיסים שלי
            </Link>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg text-sm font-medium transition"
            >
              התנתק
            </button>
          </>
        ) : (
          <Link
            to="/login"
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-sm font-medium transition"
          >
            התחבר
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
