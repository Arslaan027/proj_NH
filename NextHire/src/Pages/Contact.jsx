import React, { useState } from "react";
import ContactHeroComponent from "../Components/Contact/ContactHeroComponent";
import ContactInfoCards from "../Components/Contact/ContactInfoCards";
import ContactFormAndOfficeLocation from "../Components/Contact/ContactFormAndOfficeLocation";
import FAQ from "../Components/Contact/FAQ";

const Contact = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <ContactHeroComponent />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Contact Info Cards */}
        <ContactInfoCards />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <ContactFormAndOfficeLocation />
        </div>

        {/* FAQ */}
        <FAQ />
      </div>
    </div>
  );
};

export default Contact;
