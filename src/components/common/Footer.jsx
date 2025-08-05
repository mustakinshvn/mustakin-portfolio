import React from 'react';
import { FaGithub, FaLinkedin, FaCode } from 'react-icons/fa';
import { SiCodeforces } from "react-icons/si";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="container mx-auto text-center">
        <div className="flex justify-center space-x-6 mb-4">
          <a href="https://github.com/mustakinshvn" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors duration-300">
            <FaGithub size={24} />
          </a>
          <a href="https://linkedin.com/in/mustakinshvn" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors duration-300">
            <FaLinkedin size={24} />
          </a>
          <a href="https://codeforces.com/profile/mustakin_shovon" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors duration-300">
            <SiCodeforces size={24} />
          </a>

          
        </div>
        <p>© {new Date().getFullYear()} Md. Mustakin Ebne Mazid. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;