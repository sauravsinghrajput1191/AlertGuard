import React, { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi"; 
import logo from "../assets/Alertsheild2..jpg";

const Navbar = ({ setActivePage, setIsAuthenticated }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-blue-600 via-blue-500 to-blue-400 text-white p-4 shadow-lg border-b-4 border-blue-800">
      <div className="flex justify-between items-center">
        
        <div className="flex items-center space-x-3">
          <img 
            src={logo} 
            alt="Alertshield Logo" 
            className="h-12 w-12 rounded-full border-2 border-white shadow-lg"
          />
          <div className="text-3xl font-extrabold tracking-wide">AlertShield</div>
        </div>

        
        <div className="hidden md:flex space-x-8 text-lg font-medium">
          <button
            className="hover:text-yellow-300 transform hover:scale-105 transition-all duration-200"
            onClick={() => setActivePage("dashboard")}
          >
            Dashboard
          </button>
          <button
            className="hover:text-yellow-300 transform hover:scale-105 transition-all duration-200"
            onClick={() => setActivePage("alerts")}
          >
            Alerts
          </button>
          <button
            className="hover:text-yellow-300 transform hover:scale-105 transition-all duration-200"
            onClick={() => setActivePage("help")}
          >
            Disaster Help
          </button>
        </div>

        
        <button
          className="bg-yellow-500 hover:bg-yellow-600 px-5 py-2 rounded-lg shadow-md border-2 border-black transform hover:scale-105 transition-all duration-200 hidden md:block text-black"
          onClick={() => setIsAuthenticated(false)}
        >
          Logout
        </button>

        
        <div className="md:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <FiX size={28} /> : <FiMenu size={28} />}
          </button>
        </div>
      </div>

      
      {isMenuOpen && (
        <div className="flex flex-col mt-4 space-y-4 md:hidden">
          <button
            className="text-lg hover:text-yellow-300"
            onClick={() => {
              setActivePage("dashboard");
              setIsMenuOpen(false);
            }}
          >
            Dashboard
          </button>
          <button
            className="text-lg hover:text-yellow-300"
            onClick={() => {
              setActivePage("alerts");
              setIsMenuOpen(false);
            }}
          >
            Alerts
          </button>
          <button
            className="text-lg hover:text-yellow-300"
            onClick={() => {
              setActivePage("help");
              setIsMenuOpen(false);
            }}
          >
           Disaster Help
          </button>
          <button
            className="bg-yellow-500 hover:bg-yellow-600 px-4 py-2 rounded-lg shadow-md border-2 border-yellow-700 text-black"
            onClick={() => setIsAuthenticated(false)}
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

