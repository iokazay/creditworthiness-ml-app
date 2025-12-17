import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => (
  <nav className="bg-gradient-to-r from-blue-600 to-indigo-700 p-4 text-white shadow-md">
    <div className="container mx-auto flex justify-between items-center">
      <h1 className="text-xl font-semibold">💳 Creditworthiness App</h1>
      <div className="space-x-6 text-sm font-medium">
        <Link to="/" className="hover:text-yellow-300">Login</Link>
        <Link to="/register" className="hover:text-yellow-300">Register</Link>
        <Link to="/profile" className="hover:text-yellow-300">Profile</Link>
      </div>
    </div>
  </nav>
);

export default Navbar;
