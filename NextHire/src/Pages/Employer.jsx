import React, { useRef } from "react";
import EmployerHeroSection from "../Components/Employer/EmployerHeroSection";
import Services from "../Components/Employer/Services";
import Benefits from "../Components/Employer/Benefits";
import ContactForm from "../Components/Employer/ContactForm";

const Employers = () => {
  const contactRef = useRef(null); // ref for ContactForm

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <EmployerHeroSection
        scrollToContact={() =>
          contactRef.current?.scrollIntoView({ behavior: "smooth" })
        }
      />

      {/* Services */}
      <Services />

      {/* Benefits */}
      <Benefits />

      {/* Contact Form */}
      <div ref={contactRef}>
        <ContactForm />
      </div>
    </div>
  );
};

export default Employers;
