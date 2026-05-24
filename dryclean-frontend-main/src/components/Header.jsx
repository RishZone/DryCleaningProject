import React from "react";

const Header = ({ onLogin, onSignup }) => {
  return (
    <header className="bg-blue-600 text-white py-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold ml-4">DryCleanPro</h1>
        <nav>
          <ul className="flex space-x-4 mr-4 items-center">
            <li><a href="#services" className="hover:underline">Services</a></li>
            <li><a href="#pricing" className="hover:underline">Pricing</a></li>
            <li><a href="#contact" className="hover:underline">Contact</a></li>
            <li><button onClick={onLogin} className="ml-4 bg-white text-blue-600 font-semibold px-4 py-1 rounded hover:bg-blue-100">Login</button></li>
            <li><button onClick={onSignup} className="bg-blue-800 text-white px-4 py-1 rounded hover:bg-blue-900">Sign Up</button></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
