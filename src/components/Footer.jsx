import React from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter, FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white p-6">
      <div className="max-w-7xl mx-auto px-4 text-center">
        
       
        <div className="flex justify-center space-x-6 mb-4">
          <a href="https://www.facebook.com/profile.php?id=100041078685883" className="hover:text-blue-500">
            <FaFacebookF size={24} />
          </a>
          <a href="#" className="hover:text-pink-500">
            <FaInstagram size={24} />
          </a>
          <a href="https://www.linkedin.com/in/ankit-mishra-43858a255/" className="hover:text-blue-400">
            <FaLinkedinIn size={24} />
          </a>
          <a href="#" className="hover:text-blue-300">
            <FaTwitter size={24} />
          </a>
          <a href="#" className="hover:text-gray-400">
            <FaGithub size={24} />
          </a>
        </div>

        <div className="flex flex-wrap justify-center space-x-6 text-sm mb-4">
          <a href="#" className="hover:text-blue-400">Privacy Policy</a>
          <a href="#" className="hover:text-blue-400">Terms of Service</a>
          <a href="#" className="hover:text-blue-400">Contact Us</a>
          {/* <a href="#" className="hover:text-blue-400">Creators Team</a> */}
        </div>

       <p className="text-sm text-gray-400">
          © {new Date().getFullYear()} AlertSheild | All Rights Reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;
