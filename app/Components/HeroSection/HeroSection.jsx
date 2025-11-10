"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';

export default function HeroSection() {
  const [currentCar, setCurrentCar] = useState(0);

  const cars = [
    { image: "/AppHeroPics/rangerover.jpg" },
    { image: "/AppHeroPics/benz.jpg" },
    { image: "/AppHeroPics/mbw.jpg" },
    { image: "/AppHeroPics/audi.jpg" },
    { image: "/AppHeroPics/mazda.jpg" },
    { image: "/AppHeroPics/nissan.jpg" },
    { image: "/AppHeroPics/subaru.jpg" },
    { image: "/AppHeroPics/toyota.jpg" },
    { image: "/AppHeroPics/rangerover1.jpg" }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentCar((prev) => (prev + 1) % cars.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [cars.length]);

  return (
    <section className="relative h-[80vh] min-h-[600px] bg-gray-900 overflow-hidden">
      
      {/* Full Screen Car Images - Cover Entire Section */}
      <div className="relative w-full h-full">
        {cars.map((car, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-1000 ease-out ${
              currentCar === index
                ? 'opacity-100 translate-x-0 scale-100'
                : 'opacity-0 translate-x-full scale-105'
            }`}
          >
            {/* Large Car Image Container - Full Coverage */}
            <div className="relative w-full h-full">
              <Image
                src={car.image}
                alt={`Premium Car ${index + 1}`}
                fill
                className="object-cover"
                priority={index === 0}
                quality={100}
                sizes="100vw"
              />
              
              {/* Dark Overlay for Contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/10"></div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Dots Removed - Only Images Visible */}
    </section>
  );
}