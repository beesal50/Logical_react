import React from "react";

const Navbar = ({ name, onLogout }) => {
  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-gray-900 text-white">
      <div className="text-lg font-semibold">Hello, {name}</div>
      <button
        onClick={onLogout}
        className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-md transition"
      >
        Logout
      </button>
    </nav>
  );
};

export default Navbar;
