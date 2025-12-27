import React from "react";
import { Users, Target, Award, Heart } from "lucide-react";
import { motion } from "framer-motion";

const values = [
  {
    icon: <Target className="h-8 w-8" />,
    title: "Mission-Driven",
    description:
      "We're committed to connecting the right talent with the right opportunities, creating mutual success for all parties.",
  },
  {
    icon: <Heart className="h-8 w-8" />,
    title: "People-First",
    description:
      "Every interaction is built on trust, respect, and genuine care for the individuals we serve.",
  },
  {
    icon: <Award className="h-8 w-8" />,
    title: "Excellence",
    description:
      "We maintain the highest standards in everything we do, from candidate screening to client service.",
  },
  {
    icon: <Users className="h-8 w-8" />,
    title: "Collaboration",
    description:
      "Success comes through partnership - we work closely with both candidates and employers to achieve optimal outcomes.",
  },
];

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.25, // delay between each card
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const Values = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Our Values
          </h2>
          <p className="text-md text-gray-600 max-w-2xl mx-auto">
            The principles that guide everything we do and shape our
            relationships with candidates and clients
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {values.map((value, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="bg-white rounded-xl p-8 text-center hover:shadow-lg transition-shadow duration-300"
              whileHover={{ scale: 1.05, transition: { duration: 0.3 } }}
            >
              {/* Icon with bounce hover */}
              <motion.div
                whileHover={{ scale: 1.2, rotate: 10 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-primary"
              >
                {value.icon}
              </motion.div>

              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {value.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Values;
