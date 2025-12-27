import { Building, Target, TrendingUp, Users } from "lucide-react";
import React from "react";
import { motion } from "framer-motion";

const Services = () => {
  const services = [
    {
      icon: <Users className="h-8 w-8" />,
      title: "Talent Sourcing",
      description:
        "Access our extensive network of pre-screened, qualified candidates across all industries and skill levels.",
    },
    {
      icon: <Target className="h-8 w-8" />,
      title: "Custom Recruiting",
      description:
        "Dedicated recruiters who understand your company culture and specific requirements for each role.",
    },
    {
      icon: <TrendingUp className="h-8 w-8" />,
      title: "Market Insights",
      description:
        "Comprehensive salary data, hiring trends, and competitive intelligence to inform your talent strategy.",
    },
    {
      icon: <Building className="h-8 w-8" />,
      title: "Employer Branding",
      description:
        "Enhance your company's reputation in the talent market to attract top-tier candidates.",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Comprehensive Hiring Solutions
          </h2>
          <p className="text-md text-gray-600 max-w-3xl mx-auto">
            From sourcing to onboarding, we provide end-to-end recruiting
            services tailored to your needs
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center p-6 rounded-xl border border-gray-200 hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
