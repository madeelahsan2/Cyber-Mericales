import React from 'react';
import { 
  HeartIcon 
} from '@heroicons/react/24/outline';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { name: 'About Us', href: '#about' },
      { name: 'Our Mission', href: '#about' },
      { name: 'Team', href: '#about' },
      { name: 'Careers', href: '#' }
    ],
    services: [
      { name: 'Courses', href: '#courses' },
      { name: 'CTF Challenges', href: '#services' },
      { name: 'Quizzes', href: '#services' },
      { name: 'Awareness', href: '#services' }
    ],
    support: [
      { name: 'Contact', href: '#contact' },
      { name: 'FAQ', href: '#' },
      { name: 'Help Center', href: '#' },
      { name: 'Community', href: '#' }
    ],
    legal: [
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
      { name: 'Cookie Policy', href: '#' },
      { name: 'GDPR', href: '#' }
    ]
  };

  return (
    <footer className="bg-cyber-darker border-t border-cyber-blue/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h3 className="text-2xl font-cyber font-bold gradient-text">
                Cyber Miracles
              </h3>
              <p className="text-gray-400 mt-2">
                Empowering the Next Generation of Cyber Warriors
              </p>
            </div>
            
            <p className="text-gray-400 leading-relaxed mb-6">
              We are dedicated to providing high-quality cybersecurity education through 
              innovative learning experiences, hands-on practice, and real-world scenarios.
            </p>

            {/* Social Links */}
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-cyber-gray rounded-full flex items-center justify-center hover:bg-cyber-blue hover:text-black transition-colors duration-200">
                <span className="text-lg">📘</span>
              </a>
              <a href="#" className="w-10 h-10 bg-cyber-gray rounded-full flex items-center justify-center hover:bg-cyber-blue hover:text-black transition-colors duration-200">
                <span className="text-lg">💼</span>
              </a>
              <a href="#" className="w-10 h-10 bg-cyber-gray rounded-full flex items-center justify-center hover:bg-cyber-blue hover:text-black transition-colors duration-200">
                <span className="text-lg">🐦</span>
              </a>
              <a href="#" className="w-10 h-10 bg-cyber-gray rounded-full flex items-center justify-center hover:bg-cyber-blue hover:text-black transition-colors duration-200">
                <span className="text-lg">🐙</span>
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-cyber-blue transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-cyber-blue transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-cyber-blue transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="border-t border-gray-700 pt-8 mb-8">
          <div className="max-w-md">
            <h4 className="text-white font-semibold mb-4">Stay Updated</h4>
            <p className="text-gray-400 text-sm mb-4">
              Subscribe to our newsletter for the latest cybersecurity insights and course updates.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 bg-cyber-dark border border-gray-600 rounded-l-lg text-white placeholder-gray-400 focus:outline-none focus:border-cyber-blue"
              />
              <button className="px-6 py-2 bg-gradient-to-r from-cyber-blue to-cyber-green text-black font-semibold rounded-r-lg hover:scale-105 transition-transform duration-200">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            {/* Copyright */}
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © {currentYear} Cyber Miracles. All rights reserved.
            </div>

            {/* Legal Links */}
            <div className="flex flex-wrap gap-6 text-sm">
              {footerLinks.legal.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="text-gray-400 hover:text-cyber-blue transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Made with love */}
          <div className="text-center mt-6 text-gray-500 text-sm">
            Made with <HeartIcon className="inline-block w-4 h-4 text-red-500" /> for the cybersecurity community
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 