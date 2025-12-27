import React from "react";
import { Mail } from "lucide-react";

const NewsLetterSubscription = () => {
  return (
    <section className="mt-20 relative bg-gradient-to-r from-green-50 via-white to-green-50 rounded-3xl shadow-xl p-10 lg:p-16 text-center overflow-hidden">
      {/* Decorative background circles */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-green-100 rounded-full blur-3xl opacity-30" />
      <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-green-200 rounded-full blur-3xl opacity-20" />

      {/* Content */}
      <div className="relative z-10">
        <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
          Stay Ahead in Your Career
        </h2>
        <p className="text-lg lg:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Get the latest career insights, industry trends, and job market
          updates delivered to your inbox weekly.
        </p>

        <div className="max-w-lg mx-auto flex flex-col sm:flex-row items-center gap-4">
          <div className="relative flex-1 w-full">
            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-green-500 shadow-sm"
            />
          </div>
          <button className="px-6 py-3 bg-primary hover:bg-green-700 text-white rounded-full shadow-md transition transform hover:scale-105">
            Subscribe
          </button>
        </div>

        <p className="text-sm text-gray-500 mt-6">
          🚀 No spam, unsubscribe at any time.
        </p>
      </div>
    </section>
  );
};

export default NewsLetterSubscription;
