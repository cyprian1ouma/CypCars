"use client";

import React, { useState } from 'react';
import { FaCar, FaCheckCircle, FaStar, FaShieldAlt, FaHeadset, FaTimes, FaMapMarkerAlt, FaUser, FaCalendar, FaSnowflake, FaMusic, FaCamera, FaWifi, FaShield, FaCog, FaUmbrella, FaGasPump, FaKey } from 'react-icons/fa';

const CarHire = () => {
  const [selectedCar, setSelectedCar] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const features = [
    {
      icon: <FaCar className="text-3xl text-blue-600" />,
      title: "Wide Range of Vehicles",
      description: "Choose from economy cars to luxury vehicles and SUVs"
    },
    {
      icon: <FaCheckCircle className="text-3xl text-green-600" />,
      title: "Easy Booking Process",
      description: "Simple online booking with instant confirmation"
    },
    {
      icon: <FaShieldAlt className="text-3xl text-red-600" />,
      title: "Full Insurance Coverage",
      description: "Comprehensive insurance for complete peace of mind"
    },
    {
      icon: <FaHeadset className="text-3xl text-purple-600" />,
      title: "24/7 Support",
      description: "Round-the-clock customer support for any assistance"
    }
  ];

  const popularCars = [
    {
      id: 1,
      name: "Toyota Corolla",
      type: "Economy",
      price: "$45/day",
      image: "/HomeImages/corollar.jpg", 
      features: ["5 Seats", "Automatic", "AC", "Bluetooth"],
      description: "Reliable and fuel-efficient compact sedan perfect for city driving and long trips.",
      fullDescription: "The Toyota Corolla is your trusted companion for everyday commuting and weekend getaways. With its exceptional fuel efficiency and comfortable interior, you'll enjoy smooth rides whether navigating city streets or cruising on highways.",
      keyFeatures: [
        "Fuel Efficient Engine",
        "Spacious Interior",
        "Advanced Safety Features",
        "Smart Connectivity"
      ],
      pickupFeatures: [
        "Airport Delivery",
        "Home Delivery", 
        "Hotel Delivery",
        "Online Booking"
      ],
      carFeatures: [
        "Air Conditioning", "Airbag", "Bluetooth", "FM Radio",
        "Full Tank Policy", "Power Windows", "Parking Sensors"
      ],
      brand: "Toyota",
      location: "Nairobi",
      owner: "John Kamau",
      memberSince: 2020,
      rating: 4.8,
      reviewCount: 128
    },
    {
      id: 2,
      name: "Honda CR-V",
      type: "SUV",
      price: "$65/day",
      image: "/HomeImages/crv.jpg",
      features: ["7 Seats", "4WD", "GPS", "Sunroof"],
      description: "Spacious SUV with advanced features for family trips and adventure.",
      fullDescription: "The Honda CR-V combines versatility with sophistication. Its spacious cabin accommodates up to 7 passengers comfortably, while the advanced 4WD system ensures confident driving in various road conditions. Perfect for family vacations and outdoor adventures.",
      keyFeatures: [
        "All-Wheel Drive",
        "Spacious 7-Seater",
        "Advanced Navigation",
        "Panoramic Sunroof"
      ],
      pickupFeatures: [
        "Airport Delivery",
        "Chauffeur Option",
        "Home Delivery",
        "SGR Terminal Delivery"
      ],
      carFeatures: [
        "4x4", "Air Conditioning", "Airbag", "Bluetooth", "Dashcam",
        "FM Radio", "Full Tank Policy", "Parking Sensors", "Power Windows",
        "Reverse Camera", "Sunroof"
      ],
      brand: "Honda",
      location: "Mombasa", 
      owner: "Sarah Wanjiku",
      memberSince: 2019,
      rating: 4.9,
      reviewCount: 95
    },
    {
      id: 3,
      name: "Mercedes C-Class",
      type: "Luxury",
      price: "$120/day",
      image: "/HomeImages/cclass.jpg",
      features: ["Premium Sound", "Leather Seats", "Panoramic Roof"],
      description: "Executive luxury sedan with premium features and superior comfort.",
      fullDescription: "Experience unparalleled luxury with the Mercedes C-Class. From its handcrafted leather interior to the state-of-the-art infotainment system, every detail is designed for excellence. The smooth ride and advanced driver assistance systems make every journey extraordinary.",
      keyFeatures: [
        "Premium Leather Interior",
        "Advanced Sound System", 
        "Panoramic Glass Roof",
        "Driver Assistance Package"
      ],
      pickupFeatures: [
        "Airport Delivery",
        "Chauffeur Option",
        "Home Delivery",
        "Hotel Delivery",
        "Online Booking"
      ],
      carFeatures: [
        "Air Conditioning", "Airbag", "Bluetooth", "Dashcam", "FM Radio",
        "Full Tank Policy", "Leather Seats", "Parking Sensors", "Power Windows",
        "Premium Sound", "Reverse Camera", "Sunroof", "Tinted Windows"
      ],
      brand: "Mercedes-Benz",
      location: "Nairobi",
      owner: "David Ochieng",
      memberSince: 2018,
      rating: 4.9,
      reviewCount: 203
    }
  ];

  const openCarModal = (car) => {
    setSelectedCar(car);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeCarModal = () => {
    setIsModalOpen(false);
    setSelectedCar(null);
    document.body.style.overflow = 'unset';
  };

  const CarModal = ({ car }) => {
    if (!car) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="sticky top-0 bg-white border-b border-gray-200 p-6 rounded-t-2xl">
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-3xl font-bold text-gray-900">{car.name}</h2>
                <div className="flex items-center space-x-4 mt-2">
                  <div className="flex items-center space-x-1">
                    <FaStar className="text-yellow-400" />
                    <span className="text-gray-700 font-semibold">Not Rated</span>
                    <span className="text-gray-500">from 0 review</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={closeCarModal}
                className="text-gray-400 hover:text-gray-600 text-2xl"
              >
                <FaTimes />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-6">
            {/* Left Column - Image & Basic Info */}
            <div className="lg:col-span-2 space-y-6">
              {/* Main Image */}
              <div className="rounded-xl overflow-hidden">
                <img 
                  src={car.image} 
                  alt={car.name}
                  className="w-full h-64 object-cover"
                />
              </div>

              {/* Quick Features */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <FaUmbrella className="text-green-600 text-xl mx-auto mb-2" />
                  <p className="text-sm font-semibold">Free Cancellation</p>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <FaKey className="text-blue-600 text-xl mx-auto mb-2" />
                  <p className="text-sm font-semibold">Pay at Pickup</p>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <FaGasPump className="text-purple-600 text-xl mx-auto mb-2" />
                  <p className="text-sm font-semibold">Unlimited Mileage</p>
                </div>
                <div className="text-center p-4 bg-orange-50 rounded-lg">
                  <FaCar className="text-orange-600 text-xl mx-auto mb-2" />
                  <p className="text-sm font-semibold">Shuttle to Car</p>
                </div>
              </div>

              {/* Description */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Description</h3>
                <p className="text-gray-700 leading-relaxed">
                  {car.fullDescription}
                </p>
                
                <div className="mt-6">
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">🌟 Key Features:</h4>
                  <ul className="space-y-2">
                    {car.keyFeatures.map((feature, index) => (
                      <li key={index} className="flex items-center space-x-2">
                        <FaCheckCircle className="text-green-500" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Pickup Features */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Pickup Features</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {car.pickupFeatures.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <FaCheckCircle className="text-green-500 text-sm" />
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Car Features */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Car Features</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {car.carFeatures.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <FaCheckCircle className="text-blue-500 text-sm" />
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
                <button className="mt-4 text-blue-600 hover:text-blue-800 font-semibold">
                  Show All ›
                </button>
              </div>

              {/* Brand */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Brands</h3>
                <p className="text-gray-700">{car.brand}</p>
              </div>

              {/* Location */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Car's Location</h3>
                <div className="bg-gray-100 rounded-lg p-4 text-center">
                  <FaMapMarkerAlt className="text-red-500 text-2xl mx-auto mb-2" />
                  <p className="text-gray-600">Car Hire in {car.location}</p>
                  <p className="text-sm text-gray-500 mt-2">
                    This page can't load Google Maps correctly.
                    <br />
                    Do you own this website? OK
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column - Booking & Details */}
            <div className="space-y-6">
              {/* Price & Booking */}
              <div className="bg-blue-50 rounded-xl p-6">
                <div className="text-3xl font-bold text-blue-600 mb-4">{car.price}</div>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      <FaMapMarkerAlt className="inline mr-2" />
                      Location
                    </label>
                    <p className="text-gray-600">Car Hire in {car.location}</p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      <FaCalendar className="inline mr-2" />
                      Pick Up Time
                    </label>
                    <p className="text-gray-600">dd/mm/yyyy, 16:21</p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      <FaCalendar className="inline mr-2" />
                      Return Time
                    </label>
                    <p className="text-gray-600">dd/mm/yyyy, 16:21</p>
                  </div>

                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colors duration-300">
                    Book Now
                  </button>
                </div>
              </div>

              {/* Owner Info */}
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Owner</h3>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <FaUser className="text-blue-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{car.owner}</p>
                    <p className="text-sm text-gray-600">Member Since {car.memberSince}</p>
                  </div>
                </div>
              </div>

              {/* Reviews */}
              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Reviews</h3>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">0/5</div>
                  <div className="flex items-center justify-center space-x-1 my-2">
                    {[1,2,3,4,5].map((star) => (
                      <FaStar key={star} className="text-gray-300" />
                    ))}
                  </div>
                  <p className="text-gray-600">Not Rated</p>
                  <p className="text-sm text-gray-500">Based on 0 review</p>
                  
                  <div className="mt-4 space-y-2 text-sm text-gray-600">
                    <div className="flex justify-between"><span>Excellent</span><span>0</span></div>
                    <div className="flex justify-between"><span>Very Good</span><span>0</span></div>
                    <div className="flex justify-between"><span>Average</span><span>0</span></div>
                    <div className="flex justify-between"><span>Poor</span><span>0</span></div>
                    <div className="flex justify-between"><span>Terrible</span><span>0</span></div>
                  </div>
                  
                  <p className="text-sm text-gray-500 mt-4">Showing 1 - 0 of 0 in total</p>
                  <button className="mt-4 w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 rounded-lg font-semibold transition-colors duration-300">
                    Write a review
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Car <span className="text-blue-600">Hire</span> Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Rent the perfect vehicle for your journey. Whether for business or pleasure, 
            we have the right car for every occasion.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 p-3 bg-blue-50 rounded-full">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Popular Cars Section */}
        <div className="mb-12">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-8">
            Popular Rental Cars
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {popularCars.map((car, index) => (
              <div 
                key={car.id}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 cursor-pointer"
                onClick={() => openCarModal(car)}
              >
                {/* Car Image */}
                <div className="relative h-48 bg-gray-200">
                  <img 
                    src={car.image} 
                    alt={car.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      console.log('Image failed to load:', car.image);
                      e.target.src = "/api/placeholder/300/200";
                    }}
                  />
                  <div className="absolute top-4 right-4">
                    <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {car.type}
                    </span>
                  </div>
                </div>

                {/* Car Details */}
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="text-xl font-bold text-gray-900">{car.name}</h4>
                    <span className="text-2xl font-bold text-blue-600">{car.price}</span>
                  </div>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {car.features.map((feature, featureIndex) => (
                      <span 
                        key={featureIndex}
                        className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* Rating and Book Button */}
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-1">
                      <FaStar className="text-yellow-400" />
                      <span className="text-gray-700 font-semibold">{car.rating}</span>
                      <span className="text-gray-500">({car.reviewCount} reviews)</span>
                    </div>
                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors duration-300">
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-3xl p-8 md:p-12 text-center text-white">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Hit the Road?
          </h3>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            Book your perfect rental car today and enjoy exclusive deals and premium service.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-3 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105">
              Browse All Vehicles
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3 rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105">
              Call: (+254) 745408553
            </button>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 text-center">
          <div>
            <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">500+</div>
            <div className="text-gray-600">Vehicles Available</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-green-600 mb-2">24/7</div>
            <div className="text-gray-600">Customer Support</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-purple-600 mb-2">50+</div>
            <div className="text-gray-600">Pickup Locations</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-orange-600 mb-2">10K+</div>
            <div className="text-gray-600">Happy Customers</div>
          </div>
        </div>
      </div>

      {/* Car Detail Modal */}
      {isModalOpen && <CarModal car={selectedCar} />}
    </section>
  );
};

export default CarHire;