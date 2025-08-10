
import React, { useState } from "react";
import Navbar from "./Navbar";
import { useNavigate } from 'react-router-dom';
import Signup from "./Signup"; 
import Footer from "./Footer";
const Login = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignUpClick = () => {
    navigate('/signup'); 
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (email === "kumar1210ankit@gmail.com" && password === "password") {
      onLogin();
    } else {
      alert("Invalid email or password! Try again.");
    }
  };

  return (
    <div className="flex flex-col w-full">
      <Navbar />
      <div 
        className="flex flex-col md:flex-row h-screen bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `url('https://cdn.pixabay.com/photo/2018/11/14/16/21/architecture-3815566_1280.jpg')`,
          backgroundAttachment: 'fixed',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="flex-1 flex flex-col justify-center items-center bg-black/60 p-10 text-white">
          <h2 className="text-3xl font-extrabold text-yellow-400 text-center mb-6 drop-shadow-lg animate-pulse">
            Welcome to Disaster Alert Hub!
          </h2>
          <p className="text-xl text-gray-300 text-center mb-8 italic">
            Stay informed, stay safe — Login or Sign Up to access real-time alerts and the dashboard.
          </p>

          <div className="bg-white p-8 rounded-2xl shadow-2xl w-96 backdrop-blur-lg">
            <h2 className="text-3xl font-bold mb-6 text-center text-blue-600">Login</h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-gray-700 font-semibold">Email</label>
                <input
                  type="email"
                  className="w-full p-3 border rounded-lg mt-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="mb-4">
                <label className="block text-gray-700 font-semibold">Password</label>
                <input
                  type="password"
                  className="w-full p-3 border rounded-lg mt-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <br/>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-500 to-blue-700 text-white py-3 rounded-lg font-bold shadow-md hover:from-blue-700 hover:to-blue-900 transition duration-300"
              >
                Login
              </button>
              <div className="flex items-center justify-center my-4 text-gray-500 font-semibold">
                OR
              </div>

              <button
                onClick={handleSignUpClick}
                type="button"
                className="w-full bg-gradient-to-r from-green-500 to-green-700 text-white py-3 rounded-lg font-bold shadow-md hover:from-green-700 hover:to-green-900 transition duration-300"
              >
                Sign Up
              </button>
            </form>
          </div>
        </div>
        
      </div>
      <Footer />
    </div>
  );
};

export default Login;

