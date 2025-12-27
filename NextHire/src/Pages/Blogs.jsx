import React from "react";

import BlogsHeroSection from "../Components/Blog/BlogsHeroSection";
import FeaturedPost from "../Components/Blog/FeaturedPost";
import BlogsPostsClusters from "../Components/Blog/BlogsPostsClusters";
import NewsLetterSubscription from "../Components/Blog/NewsLetterSubscription";

const Blog = () => {
  const categories = [
    "All Posts",
    "Career Tips",
    "Industry Insights",
    "Future of Work",
    "Career Growth",
    "Personal Branding",
    "Networking",
    "Career Change",
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <BlogsHeroSection />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Featured Post */}
        <FeaturedPost />
        {/* Categories */}
        <section className="mb-12">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category, index) => (
              <button
                key={index}
                className={`px-4 py-2 rounded-lg text-sm font-medium border ${
                  index === 0
                    ? "bg-primary text-white border-green-600"
                    : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </section>

        {/* Blog Posts Grid */}
        <BlogsPostsClusters />
        {/* Load More */}

        {/* Newsletter Signup */}
        <NewsLetterSubscription />
      </div>
    </div>
  );
};

export default Blog;
