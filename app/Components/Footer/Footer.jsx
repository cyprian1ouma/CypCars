"use client";

import React from 'react';
import { FaMapMarkerAlt, FaCar, FaHeadset, FaShareAlt, FaStar, FaTripadvisor, FaGoogle, FaFacebook, FaPhone, FaEnvelope, FaMap } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-blue-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Car Rental Locations */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 mb-4">
              <FaMapMarkerAlt className="text-blue-400 text-xl" />
              <h3 className="text-xl font-bold text-white">Car Rental Locations</h3>
            </div>
            <ul className="space-y-3">
              {[
                "Car Hire - Nairobi",
                "Car Hire - Mombasa",
                "Car Hire - Kisumu",
                "Car Hire - Eldoret",
                "Car Hire - Nakuru",
                "Car Hire - Nanyuki",
                "Car Hire - Kisii"
              ].map((location, index) => (
                <li key={index}>
                  <a 
                    href="#" 
                    className="text-blue-300 hover:text-blue-400 transition-colors duration-200 flex items-center space-x-2"
                  >
                    <FaCar className="text-blue-500 text-sm" />
                    <span>{location}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* MyHire & Rental Services */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 mb-4">
              <FaCar className="text-blue-400 text-xl" />
              <h3 className="text-xl font-bold text-white">MyHire & Rental Services</h3>
            </div>
            <ul className="space-y-3">
              {[
                "Day Activities",
                "Tours & Travels",
                "Accommodation",
                "Funeral Transportation",
                "Corporate Accounts",
                "Group Transportation",
                "Wedding Transportation"
              ].map((service, index) => (
                <li key={index}>
                  <a 
                    href="#" 
                    className="text-gray-300 hover:text-blue-400 transition-colors duration-200 flex items-center space-x-2"
                  >
                    <FaStar className="text-blue-500 text-sm" />
                    <span>{service}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 mb-4">
              <FaHeadset className="text-purple-400 text-xl" />
              <h3 className="text-xl font-bold text-white">Support</h3>
            </div>
            <ul className="space-y-3">
              {[
                "FAQs",
                "Contact Us",
                "Corporates",
                "Make Money",
                "Partnerships",
                "Our Privacy Policy",
                "Terms & Conditions"
              ].map((item, index) => (
                <li key={index}>
                  <a 
                    href="#" 
                    className="text-gray-300 hover:text-purple-400 transition-colors duration-200 flex items-center space-x-2"
                  >
                    <FaHeadset className="text-purple-500 text-sm" />
                    <span>{item}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Reviews */}
          <div className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-2 mb-4">
                <FaShareAlt className="text-yellow-400 text-xl" />
                <h3 className="text-xl font-bold text-white">Social & Reviews</h3>
              </div>
              <div className="space-y-3">
                {[
                  { name: "All Reviews", icon: FaStar, color: "text-yellow-400" },
                  { name: "Trip Advisor", icon: FaTripadvisor, color: "text-green-400" },
                  { name: "Google Ratings", icon: FaGoogle, color: "text-blue-400" },
                  { name: "Facebook Reviews", icon: FaFacebook, color: "text-blue-500" }
                ].map((item, index) => (
                  <a 
                    key={index}
                    href="#" 
                    className="text-gray-300 hover:text-white transition-colors duration-200 flex items-center space-x-2 group"
                  >
                    <item.icon className={`${item.color} text-lg group-hover:scale-110 transition-transform duration-200`} />
                    <span className="group-hover:translate-x-1 transition-transform duration-200">{item.name}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-3 pt-4 border-t border-gray-700">
              <div className="flex items-center space-x-3">
                <FaPhone className="text-green-400" />
                <span className="text-gray-300">(+254) 745408553</span>
              </div>
              <div className="flex items-center space-x-3">
                <FaEnvelope className="text-blue-400" />
                <span className="text-gray-300">info@cypcars.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <FaMap className="text-red-400" />
                <span className="text-gray-300">Nairobi, Kenya</span>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Subscription */}
        <div className="mt-12 pt-8 border-t border-gray-700">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl font-bold text-white mb-4">
              Subscribe to Our Newsletter
            </h3>
            <p className="text-gray-300 mb-6">
              Get the latest deals and updates on our car rental services
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <input 
                type="email" 
                placeholder="Enter your email"
                className="px-4 py-3 rounded-lg bg-gray-800 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 flex-grow max-w-md"
              />
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300 transform hover:scale-105">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="bg-gray-800 border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-300 text-center md:text-left">
              <p>&copy; {currentYear} CypCars. All rights reserved.</p>
            </div>
            
            <div className="flex space-x-6">
              {[FaFacebook, FaGoogle, FaTripadvisor].map((Icon, index) => (
                <a 
                  key={index}
                  href="#" 
                  className="text-gray-400 hover:text-white transition-colors duration-200 transform hover:scale-110"
                >
                  <Icon className="text-xl" />
                </a>
              ))}
            </div>

            <div className="flex space-x-4 text-sm text-gray-300">
              <a href="#" className="hover:text-blue-400 transition-colors duration-200">Privacy</a>
              <span>•</span>
              <a href="#" className="hover:text-blue-400 transition-colors duration-200">Terms</a>
              <span>•</span>
              <a href="#" className="hover:text-blue-400 transition-colors duration-200">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;