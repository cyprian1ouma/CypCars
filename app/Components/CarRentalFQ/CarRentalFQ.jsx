"use client";

import React, { useState } from 'react';
import { FaChevronDown, FaChevronUp, FaQuestionCircle } from 'react-icons/fa';

const CarRentalFAQs = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "What do I need to hire a car?",
      answer: "To rent a car, you will need a valid driver's license, a national ID or passport, and a security deposit. You need to be at least 23 to 25 years old with at least 4 years driving experience. Younger drivers may need to pay a refundable security deposit or an additional fee or have extra restrictions."
    },
    {
      question: "How much does it cost to hire a car?",
      answer: "Rental costs vary based on the car type, rental duration, and season. Economy cars start from $45/day, SUVs from $65/day, and luxury vehicles from $120/day. All prices include basic insurance and 24/7 roadside assistance."
    },
    {
      question: "Do I need to pay a security deposit?",
      answer: "Yes, a refundable security deposit is required for all rentals. The amount varies by vehicle type and is fully refunded upon safe return of the vehicle with no damages or traffic violations."
    },
    {
      question: "What is the min. & max. rental period?",
      answer: "Minimum rental period is 24 hours. Maximum rental period can extend up to 30 days. For longer rentals, please contact our customer service for special arrangements and discounted rates."
    },
    {
      question: "Is insurance included in the rental cost?",
      answer: "Yes, comprehensive insurance is included in all our rental packages. This covers collision damage, theft protection, and third-party liability. Additional coverage options are available for enhanced protection."
    },
    {
      question: "What should I do if I have an accident?",
      answer: "In case of an accident, immediately contact emergency services if needed, then call our 24/7 support line. Do not admit liability. Take photos of the scene and get contact information from other parties involved."
    },
    {
      question: "Can I take the rental car outside Kenya?",
      answer: "Currently, our rental vehicles are only permitted for use within Kenya. Cross-border travel requires special authorization and additional documentation. Please contact us in advance for cross-border rental arrangements."
    },
    {
      question: "Can someone else drive the rental car?",
      answer: "Yes, additional drivers can be added to the rental agreement for a small daily fee. All additional drivers must meet the same age and license requirements and be present at the time of rental with their documentation."
    },
    {
      question: "Is fuel included in the rental price?",
      answer: "Vehicles are provided with a full tank of fuel and should be returned with a full tank. Alternatively, you can choose our fuel package where you pay for a full tank upfront and return the vehicle at any fuel level."
    },
    {
      question: "Can I hire a car without a driver?",
      answer: "Yes, all our rentals are self-drive. You have the freedom to drive yourself. If you require a chauffeur service, we can arrange that for an additional fee with advance notice."
    },
    {
      question: "Can I extend my rental period?",
      answer: "Yes, rental extensions are possible subject to vehicle availability. Please contact us at least 24 hours before your scheduled return time to request an extension. Additional rental charges will apply."
    },
    {
      question: "Do you offer pickup & drop-off services?",
      answer: "Yes, we offer convenient pickup and drop-off services at major airports, hotels, and designated locations within our service areas. This service may involve additional fees depending on the location."
    }
  ];

  // Split FAQs into two columns (6 items each)
  const firstColumnFAQs = faqs.slice(0, 6);
  const secondColumnFAQs = faqs.slice(6, 12);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const FAQColumn = ({ faqs, columnIndex }) => (
    <div className="space-y-4">
      {faqs.map((faq, index) => {
        const globalIndex = columnIndex === 0 ? index : index + 6;
        return (
          <div 
            key={globalIndex}
            className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden"
          >
            <button
              onClick={() => toggleAccordion(globalIndex)}
              className="w-full px-6 py-5 text-left flex justify-between items-center hover:bg-blue-50 transition-colors duration-200"
            >
              <div className="flex items-start space-x-4">
                <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mt-1 flex-shrink-0">
                  {globalIndex + 1}
                </span>
                <h3 className="text-lg md:text-xl font-semibold text-gray-900 pr-4">
                  {faq.question}
                </h3>
              </div>
              <div className="flex-shrink-0 ml-4">
                {openIndex === globalIndex ? (
                  <FaChevronUp className="text-blue-600 text-lg" />
                ) : (
                  <FaChevronDown className="text-gray-400 text-lg" />
                )}
              </div>
            </button>
            
            <div className={`transition-all duration-300 ease-in-out ${
              openIndex === globalIndex ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
            } overflow-hidden`}>
              <div className="px-6 pb-5 pt-2 border-t border-gray-100">
                <p className="text-gray-700 leading-relaxed text-lg">
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <section className="py-16 bg-gradient-to-br from-blue-50 to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="bg-blue-100 p-4 rounded-full">
              <FaQuestionCircle className="text-4xl text-blue-600" />
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Car Rental <span className="text-blue-600">FAQs</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Find answers to the most common questions about our car rental services
          </p>
        </div>

        {/* Two Column FAQs Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* First Column - FAQs 1-6 */}
          <FAQColumn faqs={firstColumnFAQs} columnIndex={0} />
          
          {/* Second Column - FAQs 7-12 */}
          <FAQColumn faqs={secondColumnFAQs} columnIndex={1} />
        </div>
      </div>
    </section>
  );
};

export default CarRentalFAQs;