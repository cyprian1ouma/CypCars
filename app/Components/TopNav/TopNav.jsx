"use client";

import React, { useState } from 'react';
import { FaEnvelope, FaPhone, FaWhatsapp, FaFacebook, FaTwitter, FaYoutube, FaGoogle, FaUser } from 'react-icons/fa';
import './TopNav.css';

export default function TopNav () {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  const openLoginModal = () => {
    setIsLoginModalOpen(true);
  };

  const closeLoginModal = () => {
    setIsLoginModalOpen(false);
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    // Handle login logic here
    console.log('Login submitted');
  };

  const handleSocialLogin = (provider) => {
    // Handle social login logic here
    console.log(`${provider} login clicked`);
  };

  return (
    <>
      <div className="topnav">
        <div className="topnav-container">
          {/* Logo Section */}
          <div className="logo-section">
            <div className="logo">CypCars</div>
          </div>

          {/* Contact Info Section */}
          <div className="contact-section">
            <div className="contact-item">
              <FaEnvelope className="contact-icon" />
              <span>Email</span>
            </div>
            <div className="contact-item">
              <FaPhone className="contact-icon" />
              <span>Contact</span>
            </div>
            <div className="contact-item">
              <FaWhatsapp className="contact-icon" />
              <span>WhatsApp</span>
            </div>
            <div className="login-text">
              Login To Contact Us
            </div>
          </div>

          {/* Social Media Section */}
          <div className="social-section">
            <FaFacebook className="social-icon" />
            <FaTwitter className="social-icon" />
            <FaYoutube className="social-icon" />
          </div>

          {/* Login/Register Section */}
          <div className="auth-section">
            <button className="login-btn" onClick={openLoginModal}>
              <FaUser className="login-icon" />
              Login/Register
            </button>
          </div>
        </div>
      </div>

      {/* Login Modal */}
      {isLoginModalOpen && (
        <div className="modal-overlay" onClick={closeLoginModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Login to CypCars</h2>
              <button className="close-btn" onClick={closeLoginModal}>×</button>
            </div>
            
            <form className="login-form" onSubmit={handleLoginSubmit}>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  placeholder="Enter your email"
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  placeholder="Enter your password"
                  required
                />
              </div>
              
              <button type="submit" className="submit-btn">
                Login
              </button>
            </form>

            <div className="social-login-section">
              <p>Or login with</p>
              <div className="social-buttons">
                <button 
                  className="social-btn google-btn"
                  onClick={() => handleSocialLogin('google')}
                  type="button"
                >
                  <FaGoogle className="social-btn-icon" />
                  Google
                </button>
                <button 
                  className="social-btn facebook-btn"
                  onClick={() => handleSocialLogin('facebook')}
                  type="button"
                >
                  <FaFacebook className="social-btn-icon" />
                  Facebook
                </button>
              </div>
            </div>

            <div className="register-link">
              Don't have an account? <a href="#register">Register here</a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

