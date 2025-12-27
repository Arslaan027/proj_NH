import { ArrowRight, Calendar, Clock, User } from "lucide-react";
import React from "react";
import { motion } from "framer-motion";

const FeaturedPost = () => {
  const featuredPost = {
    id: 1,
    title: "The Future of Remote Work: Trends Shaping 2024",
    excerpt:
      "As we move into 2024, remote work continues to evolve. Discover the latest trends, challenges, and opportunities that are shaping the future of distributed teams.",
    author: "Sarah Johnson",
    date: "2024-01-15",
    readTime: "8 min read",
    category: "Future of Work",
    image: "https://images.pexels.com/photos/4344878/pexels-photo-4344878.jpeg",
  };

  // Framer Motion Variants
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.3, delayChildren: 0.2 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section className="mb-16">
      <motion.div
        className="bg-white rounded-2xl shadow-lg overflow-hidden grid grid-cols-1 lg:grid-cols-2"
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        // once: true -> only animate first time
        // amount: 0.3 -> trigger when 30% of component enters view
      >
        {/* Image */}
        <motion.div
          className="h-64 lg:h-auto w-full overflow-hidden"
          initial={{ scale: 1.1, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <img
            src={featuredPost.image}
            alt={featuredPost.title}
            className="w-full h-full object-cover transform hover:scale-105 transition duration-700"
          />
        </motion.div>

        {/* Content */}
        <motion.div className="p-8 lg:p-12 space-y-4" variants={container}>
          <motion.div
            className="flex items-center space-x-4 mb-4"
            variants={item}
          >
            <span className="px-3 py-1 text-sm font-medium bg-green-100 text-primary rounded-full">
              {featuredPost.category}
            </span>
            <span className="text-sm text-gray-500">Featured Post</span>
          </motion.div>

          <motion.h2
            className="text-2xl lg:text-3xl font-bold text-gray-900"
            variants={item}
          >
            {featuredPost.title}
          </motion.h2>

          <motion.p className="text-gray-600 leading-relaxed" variants={item}>
            {featuredPost.excerpt}
          </motion.p>

          <motion.div
            className="flex items-center justify-between pt-4"
            variants={item}
          >
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <span className="flex items-center">
                <User className="h-4 w-4 mr-1" />
                {featuredPost.author}
              </span>
              <span className="flex items-center">
                <Calendar className="h-4 w-4 mr-1" />
                {new Date(featuredPost.date).toLocaleDateString()}
              </span>
              <span className="flex items-center">
                <Clock className="h-4 w-4 mr-1" />
                {featuredPost.readTime}
              </span>
            </div>

            <motion.button
              className="flex items-center px-4 py-2 bg-primary hover:bg-green-700 text-white rounded-lg transition"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              variants={item}
            >
              Read More
              <ArrowRight className="ml-2 h-4 w-4" />
            </motion.button>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default FeaturedPost;
