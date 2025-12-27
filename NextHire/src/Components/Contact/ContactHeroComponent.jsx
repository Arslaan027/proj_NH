import React from "react";
import heroImage from "../../assets/contact.jpg";
import { motion } from "framer-motion";

const ContactHeroComponent = () => {
  return (
    <section className="relative bg-gray-900 h-[85vh] flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Contact Us"
          className="w-full h-full object-cover"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content */}
      <div className="relative w-full text-center text-white px-4 sm:px-6 lg:px-8">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-4xl md:text-5xl font-bold mb-6"
        >
          Get in Touch with <span className="text-primary">NextHire</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          className="text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
        >
          Have questions about our services? Need help with your career journey?
          We’re here to assist you every step of the way.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
          className="mt-8 flex justify-center"
        >
          <button className="px-6 py-3 bg-primary hover:bg-green-700 text-white rounded-lg font-medium shadow-lg transition">
            Contact Us
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactHeroComponent;
