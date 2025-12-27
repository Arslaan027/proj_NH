import React from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Clock,
  DollarSign,
  ArrowRight,
  PoundSterling,
} from "lucide-react";
import { motion } from "framer-motion";
import { featuredJobs as jobs } from "../../Services/data";
import { maskText } from "../../Services/UtilityFunctions";

const FeaturedJobs = () => {
  // Motion variants
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
            Featured Opportunities
          </h2>
          <p className="text-md text-gray-600 max-w-2xl mx-auto">
            Discover hand-picked positions from top companies looking for
            exceptional talent
          </p>
        </motion.div>

        {/* Jobs Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {jobs.map((job) => (
            <motion.div
              key={job.id}
              className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300 cursor-pointer"
              variants={cardVariants}
              whileHover={{ scale: 1.03 }}
            >
              {/* Job Info */}
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {job.title}
                </h3>
                <span className="px-3 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-600 mt-1">
                  {job.type}
                </span>
              </div>
              <p className="text-primary font-medium mb-4">{maskText(job.company)}</p>

              <div className="space-y-2 mb-4">
                <div className="flex items-center text-gray-600">
                  <MapPin className="h-4 w-4 mr-2" />
                  <span className="text-sm">{maskText(job.location)}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <PoundSterling className="h-4 w-4 mr-2" />
                  <span className="text-sm">{job.salary}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Clock className="h-4 w-4 mr-2" />
                  <span className="text-sm">{job.posted}</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                {job.description}
              </p>

              {/* Skills */}
              <div className="flex flex-wrap gap-2 mb-6">
                {job.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 text-xs border border-gray-200 rounded-full text-gray-600 bg-gray-50"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* CTA Button */}
              <Link
                to="/jobs"
                className="w-full flex items-center justify-center px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-800 hover:bg-gray-50 transition"
              >
                View Details
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link to="/jobs">
            <motion.button
              className="px-6 py-2 bg-primary hover:bg-green-700 text-white rounded-lg text-sm font-semibold flex items-center justify-center mx-auto transition"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View All Jobs
              <ArrowRight className="ml-2 h-5 w-5" />
            </motion.button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedJobs;
