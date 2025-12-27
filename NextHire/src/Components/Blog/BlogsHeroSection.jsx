import React from "react";
import heroImage from "../../assets/blog.jpg";
import { motion } from "framer-motion";

const BlogsHeroSection = () => {
  return (
    <section className="relative h-[85vh] flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Career Insights"
          className="w-full h-full object-cover"
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Content */}
      <motion.div
        className="relative text-center text-white px-4 sm:px-6 lg:px-8"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0, y: 40 },
          visible: {
            opacity: 1,
            y: 0,
            transition: {
              staggerChildren: 0.3,
              duration: 0.8,
              ease: "easeOut",
            },
          },
        }}
      >
        <motion.h1
          className="text-4xl md:text-5xl font-bold mb-6"
          variants={{
            hidden: { opacity: 0, y: 30, scale: 0.95 },
            visible: { opacity: 1, y: 0, scale: 1 },
          }}
          transition={{ duration: 0.8 }}
        >
          Career Insights & Tips
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl max-w-2xl mx-auto leading-relaxed text-gray-200"
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 1 }}
        >
          Expert advice, industry insights, and career strategies to help you
          advance your professional journey.
        </motion.p>
      </motion.div>
    </section>
  );
};

export default BlogsHeroSection;
