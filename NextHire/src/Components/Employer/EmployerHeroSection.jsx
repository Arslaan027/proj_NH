import { ArrowRight, CheckCircle, Mail, Phone } from "lucide-react";
import React, { useState, useEffect } from "react";
import employer from "../../assets/employer.jpg";
import CountUp from "react-countup";
import { motion } from "framer-motion";
import ConsultationModal from "../../Models/ConsultationModal";

const EmployerHeroSection = ({ scrollToContact }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [prefill, setPrefill] = useState({
    companyName: "",
    contactNumber: "",
    email: "",
    location: "",
  });

  // Prefill modal fields from token if available
  useEffect(() => {
    const token = localStorage.getItem("jobToken");
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split(".")[1]));
        setPrefill({
          companyName: payload.company?.name || "",
          contactNumber: payload.poster?.phone || "",
          email: payload.poster?.email || "",
          location: payload.company?.location || "",
        });
      } catch (err) {
        console.error("Error decoding token:", err);
      }
    }
  }, []);

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  const staggerContainer = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.2 } },
  };

  const handleConsultationSubmit = (data) => {
    console.log("Consultation Form Data:", data);
    alert("Consultation scheduled successfully!");
    // You can call your API here to save the consultation request
  };

  return (
    <section
      className="relative bg-cover bg-center py-20"
      style={{ backgroundImage: `url(${employer})` }}
    >
      <div className="absolute inset-0 bg-white/60"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="space-y-6"
          >
            <motion.h1
              variants={fadeInUp}
              className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight"
            >
              Find the Perfect
              <span className="text-primary block">Talent for Your Team</span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-xl text-gray-600 mt-6 max-w-lg"
            >
              Partner with Next Hire to access top-tier professionals, reduce
              hiring time, and build exceptional teams that drive your business
              forward.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4 mt-8"
            >
              <button
                onClick={scrollToContact}
                className="inline-flex items-center justify-center px-6 py-3 text-white bg-primary hover:bg-secondary rounded-lg font-medium group"
              >
                Start Hiring Today
                <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-500 ease-out group-hover:rotate-45" />
              </button>

              <button
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 text-gray-700 bg-white hover:bg-gray-100 rounded-lg font-medium"
              >
                Schedule Consultation
              </button>
            </motion.div>

            {/* Quick Stats */}
            <motion.div
              variants={fadeInUp}
              className="grid grid-cols-3 gap-6 mt-12"
            >
              <div className="text-left">
                <div className="text-3xl font-bold text-primary">
                  <CountUp end={100} duration={2} separator="," />+
                </div>
                <div className="text-sm text-gray-600">Happy Clients</div>
              </div>
              <div className="text-left">
                <div className="text-3xl font-bold text-primary">
                  <CountUp end={1000} duration={2} separator="," />+
                </div>
                <div className="text-sm text-gray-600">Placements Made</div>
              </div>
              <div className="text-left">
                <div className="text-3xl font-bold text-primary">
                  <CountUp end={15} duration={2} separator="," />+
                </div>
                <div className="text-sm text-gray-600">Days Avg. Hire</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Card */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="bg-white rounded-2xl shadow-2xl p-8"
          >
            <div className="text-center mb-6">
              <h3 className="text-2xl font-semibold text-gray-900">
                Get Started Today
              </h3>
              <p className="text-gray-600 mt-2">
                Tell us about your hiring needs
              </p>
            </div>

            {/* Highlights */}
            <div className="space-y-4">
              {["Free consultation", "No upfront costs", "14-day guarantee"].map(
                (text) => (
                  <div
                    key={text}
                    className="flex items-center p-4 bg-blue-50 rounded-lg"
                  >
                    <CheckCircle className="h-5 w-5 text-primary mr-3" />
                    <span className="text-gray-700">{text}</span>
                  </div>
                )
              )}
            </div>

            {/* Contact Info */}
            <div className="mt-6 pt-6 border-t">
              <div className="flex items-center justify-center space-x-4 text-sm text-gray-600">
                <div className="flex items-center">
                  <Phone className="h-4 w-4 mr-1" />
                  (158) 234-2930
                </div>
                <div className="flex items-center">
                  <Mail className="h-4 w-4 mr-1" />
                  info@nexthirerecruitment.co.uk 
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Consultation Modal */}
      <ConsultationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleConsultationSubmit}
        prefill={prefill} // pass prefill to modal
      />
    </section>
  );
};

export default EmployerHeroSection;
