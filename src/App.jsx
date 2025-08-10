
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import AlertList from "./components/AlertList";
import Footer from "./components/Footer";
import Login from "./components/Login";
import Signup from "./components/Signup"; 
import Help from "./components/Help"; 

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activePage, setActivePage] = useState("dashboard");

  return (
    <Router>
      <div className="flex flex-col min-h-screen"> 
        {!isAuthenticated ? (
          <Routes>
            <Route path="/" element={<Login onLogin={() => setIsAuthenticated(true)} />} />
            <Route path="/signup" element={<Signup onSignup={() => setIsAuthenticated(true)} />} />
          </Routes>
        ) : (
          <>
            <Navbar setActivePage={setActivePage} setIsAuthenticated={setIsAuthenticated} />
            <div className="flex-1 p-6 bg-gray-100">
              {activePage === "dashboard" && <Dashboard />}
              {activePage === "alerts" && <AlertList />}
              {activePage === "help" && <Help />}
            </div>

            <Footer />
          </>
        )}
      </div>
    </Router>
  );
};

export default App;
