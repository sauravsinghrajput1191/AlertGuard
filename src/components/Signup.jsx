
import React, { useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
const Signup = ({ onSignup }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim()) {
      setError("Name cannot be empty.");
      return;
    }
    if (!email.includes("@")) {
      setError("Invalid email format.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setTimeout(() => {
      alert("Signup successful!");
      onSignup();
    }, 1000);
  };

  return (
    <div className="flex flex-col w-full">
      <Navbar />
      <div
        className="flex flex-col md:flex-row h-screen  justify-center items-center  bg-black/20 w-full"
        style={{
          backgroundImage: `url('https://cdn.pixabay.com/photo/2018/11/14/16/21/architecture-3815566_1280.jpg')`,
          backgroundAttachment: 'fixed',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="flex justify-center items-center h-screen  bg-white/40 w-full">
          <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md">
            <h2 className="text-3xl font-bold mb-6 text-center text-blue-600">Sign Up</h2>

            {error && (
              <div className="mb-4 text-red-500 text-center border border-red-500 bg-red-100 p-2 rounded-lg">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-gray-700 font-medium">Name</label>
                <input
                  type="text"
                  className="w-full p-3 border rounded-lg mt-1 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium">Email</label>
                <input
                  type="email"
                  className="w-full p-3 border rounded-lg mt-1 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium">Password</label>
                <input
                  type="password"
                  className="w-full p-3 border rounded-lg mt-1 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium">Confirm Password</label>
                <input
                  type="password"
                  className="w-full p-3 border rounded-lg mt-1 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 transition-all duration-300 shadow-md"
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

export default Signup;
