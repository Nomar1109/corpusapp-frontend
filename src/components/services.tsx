import React from "react";
import {
  Shield,
  Clock,
  CreditCard,
  MapPin,
  Users,
  Calendar,
} from "lucide-react";

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Our Services</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            A mobile-first and web platform where users can hire security
            professionals, schedule patrols, and manage protection services with
            ease.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div className="bg-black p-8 rounded-lg">
            <div className="flex items-center mb-6">
              <Shield className="w-8 h-8 text-blue-400 mr-3" />
              <h3 className="text-2xl font-semibold text-white">
                Hire Security Personnel
              </h3>
            </div>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start">
                <Users className="w-5 h-5 text-blue-400 mr-3 mt-0.5 flex-shrink-0" />
                <span>Hire individual or group of security watchmen</span>
              </li>
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-blue-400 mr-3 mt-0.5 flex-shrink-0" />
                <span>
                  Schedule patrol units for specific neighborhoods, events, or
                  businesses
                </span>
              </li>
              <li className="flex items-start">
                <Clock className="w-5 h-5 text-blue-400 mr-3 mt-0.5 flex-shrink-0" />
                <span>Track service status and personnel in real time</span>
              </li>
            </ul>
          </div>

          <div className="bg-black p-8 rounded-lg">
            <div className="flex items-center mb-6">
              <CreditCard className="w-8 h-8 text-green-400 mr-3" />
              <h3 className="text-2xl font-semibold text-white">
                Seamless Payments
              </h3>
            </div>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start">
                <CreditCard className="w-5 h-5 text-green-400 mr-3 mt-0.5 flex-shrink-0" />
                <span>
                  Pay via credit card, bank transfer, or integrated digital
                  wallets
                </span>
              </li>
              <li className="flex items-start">
                <Clock className="w-5 h-5 text-green-400 mr-3 mt-0.5 flex-shrink-0" />
                <span>Receive live quotes instantly through the app</span>
              </li>
              <li className="flex items-start">
                <Shield className="w-5 h-5 text-green-400 mr-3 mt-0.5 flex-shrink-0" />
                <span>
                  Request custom orders with specific service requirements
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-black p-8 rounded-lg">
            <div className="flex items-center mb-6">
              <Clock className="w-8 h-8 text-red-400 mr-3" />
              <h3 className="text-2xl font-semibold text-white">
                On-Demand Services
              </h3>
            </div>
            <ul className="space-y-3 text-gray-300">
              <li>• Services required for today or the next 3 days</li>
              <li>• Hours will be more expensive</li>
              <li>• Less options due to on-demand nature of the service</li>
            </ul>
          </div>

          <div className="bg-black p-8 rounded-lg">
            <div className="flex items-center mb-6">
              <Calendar className="w-8 h-8 text-blue-400 mr-3" />
              <h3 className="text-2xl font-semibold text-white">
                Scheduled Services
              </h3>
            </div>
            <ul className="space-y-3 text-gray-300">
              <li>• Services required for more than 3 days</li>
              <li>• Hours will be cheaper</li>
              <li>• More options due to scheduled nature of the service</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
