"use client";

import React, { useState } from 'react';
import { FaBars, FaTimes, FaChevronDown } from 'react-icons/fa';

export default function Navbar (){
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'Who We Are', href: '/about' },
    { name: 'Why Choose Us', href: '/why-choose-us' },
    { 
      name: 'How to Buy', 
      href: '/how-to-buy',
      dropdown: [
        { name: 'Buying Process', href: '/buying-process' },
        { name: 'Financing Options', href: '/financing' },
        { name: 'Trade-In', href: '/trade-in' },
        { name: 'Test Drive', href: '/test-drive' }
      ]
    },
    { 
      name: 'Our Dealers', 
      href: '/dealers',
      dropdown: [
        { name: 'Dealer Locations', href: '/dealer-locations' },
        { name: 'Become a Dealer', href: '/become-dealer' },
        { name: 'Dealer Reviews', href: '/dealer-reviews' }
      ]
    },
    { name: 'Car Hire', href: '/car-hire' },
    { name: 'Our Blog', href: '/blog' }
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleDropdown = (index) => {
    setActiveDropdown(activeDropdown === index ? null : index);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  };

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-blue-700 shadow-xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-0">
            {navItems.map((item, index) => (
              <div key={item.name} className="relative group">
                <div className="flex">
                  {item.dropdown ? (
                    <button
                      onClick={() => toggleDropdown(index)}
                      className="flex items-center px-4 py-2 text-white hover:bg-blue-800 hover:shadow-lg rounded-lg transition-all duration-300 font-medium text-sm lg:text-base mx-1"
                    >
                      {item.name}
                      <FaChevronDown className={`ml-2 h-3 w-3 transition-transform duration-300 ${
                        activeDropdown === index ? 'rotate-180' : ''
                      }`} />
                    </button>
                  ) : (
                    <a
                      href={item.href}
                      className="flex items-center px-4 py-2 text-white hover:bg-blue-800 hover:shadow-lg rounded-lg transition-all duration-300 font-medium text-sm lg:text-base mx-1"
                    >
                      {item.name}
                    </a>
                  )}
                </div>
                
                {/* Desktop Dropdown */}
                {item.dropdown && (
                  <div className="absolute left-0 mt-1 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:translate-y-0 translate-y-2">
                    <div className="bg-white rounded-xl shadow-2xl border border-blue-100 py-3 overflow-hidden">
                      {item.dropdown.map((dropdownItem) => (
                        <a
                          key={dropdownItem.name}
                          href={dropdownItem.href}
                          className="block px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-all duration-200 border-b border-gray-100 last:border-b-0"
                        >
                          {dropdownItem.name}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMobileMenu}
              className="text-white hover:bg-blue-800 p-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <FaTimes className="h-6 w-6" />
              ) : (
                <FaBars className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-gradient-to-b from-blue-700 to-blue-800 border-t border-blue-500 shadow-2xl">
            <div className="px-3 pt-3 pb-4 space-y-2">
              {navItems.map((item, index) => (
                <div key={item.name} className="border-b border-blue-600 last:border-b-0">
                  <div className="flex items-center justify-between">
                    {item.dropdown ? (
                      <button
                        onClick={() => toggleDropdown(index)}
                        className="flex items-center justify-between w-full px-4 py-3 text-white hover:bg-blue-900 rounded-xl transition-all duration-300 text-left font-medium"
                      >
                        <span>{item.name}</span>
                        <FaChevronDown className={`h-4 w-4 transition-transform duration-300 ${
                          activeDropdown === index ? 'rotate-180' : ''
                        }`} />
                      </button>
                    ) : (
                      <a
                        href={item.href}
                        className="block w-full px-4 py-3 text-white hover:bg-blue-900 rounded-xl transition-all duration-300 font-medium"
                        onClick={closeMobileMenu}
                      >
                        {item.name}
                      </a>
                    )}
                  </div>
                  
                  {/* Mobile Dropdown */}
                  {item.dropdown && activeDropdown === index && (
                    <div className="ml-4 mt-2 space-y-2 bg-blue-800 rounded-lg p-2 shadow-inner">
                      {item.dropdown.map((dropdownItem) => (
                        <a
                          key={dropdownItem.name}
                          href={dropdownItem.href}
                          className="block px-4 py-2 text-blue-100 hover:bg-blue-900 hover:text-white rounded-lg transition-all duration-200 font-normal"
                          onClick={closeMobileMenu}
                        >
                          {dropdownItem.name}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

