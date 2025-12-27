import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Search, Users, Briefcase, ArrowRight } from "lucide-react";
import JobLocationSelectorFromHeroHome from "./JobLocationSelectorFromHeroHome";
import herovid1 from "../../assets/herovideo1.mp4";
import herovid2 from "../../assets/herovideo2.mp4";
import CountUp from "react-countup";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";
import image from "../../assets/employer.jpg";

const HeroHome = () => {
  const videos = [herovid1, herovid2];
  const [currentVideo, setCurrentVideo] = useState(0);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 768);

  // Update isDesktop on resize
  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Cycle videos every 10s
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentVideo((prev) => (prev + 1) % videos.length);
    }, 10000);
    return () => clearInterval(interval);
  }, [videos.length]);

  return (
    <section className="relative md:h-[85vh] overflow-hidden py-10 md:py-0">
      {/* Background Media */}
      {isDesktop ? (
        <video
          key={currentVideo}
          src={videos[currentVideo]}
          autoPlay
          muted
          loop
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-1000"
        />
      ) : (
        <img
          src={image}
          alt="Hero Background"
          className="absolute top-0 left-0 w-full h-full object-cover blur-xl"
        />
      )}

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
          {/* Left Content */}
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tighter"
            >
              Find Your
              <span className="text-primary block">
                <TypeAnimation
                  sequence={[
                    "Dream Career",
                    2000,
                    "Next Role",
                    2000,
                    "Next Candidate",
                    2000,
                    "Opportunity",
                    2000,
                  ]}
                  speed={50}
                  repeat={Infinity}
                  wrapper="span"
                  cursor={false}
                />
                &nbsp;
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="text-lg text-white mt-6 max-w-lg"
            >
              At Next Hire Recruitment, we specialise in providing skilled,
              reliable, and fully compliant staff across the Driving, Logistics,
              Industrial, Commercial and many other sectors.
            </motion.p>

            {/* Quick Search */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-6 bg-white/90 bg-opacity-90 p-6 rounded-lg shadow-lg"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Job title or keyword"
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>

                <div className="relative">
                  <JobLocationSelectorFromHeroHome />
                </div>

                <Link
                  to="/jobs"
                  className="flex items-center justify-center w-full px-4 py-2 bg-primary hover:bg-primary text-white rounded-lg text-sm font-medium transition"
                >
                  Search Jobs
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.2 } },
              }}
              className="grid grid-cols-3 gap-6 mt-6 text-white"
            >
              {[
                { end: 100, label: "Active Jobs" },
                { end: 1000, label: "Candidates Placements" },
                { end: 5, label: "Partner Companies" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  transition={{ duration: 0.6 }}
                  className="text-center"
                >
                  <div className="md:text-3xl text-2xl font-bold text-primary">
                    <CountUp end={stat.end} duration={2} separator="," />+
                  </div>
                  <div className="md:text-sm text-xs">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right Content */}
          <div className="relative space-y-8">
            {/* Job Seekers Card */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, type: "spring" }}
              className="bg-white/90 rounded-2xl shadow-2xl p-8"
            >
              <div className="flex items-center space-x-4 mb-6">
                <div className="bg-green-100 p-3 rounded-full">
                  <Users className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-xl text-gray-700">
                    For Job Seekers
                  </h3>
                  <p className="text-gray-600 text-xs">Find your perfect match</p>
                </div>
              </div>
              <div className="flex gap-[2px] flex-col">
                <Link to="/jobs">
                  <button className="w-full flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-900 hover:bg-gray-50 transition">
                    <Briefcase className="mr-2 h-4 w-4" />
                    Browse All Jobs
                  </button>
                </Link>
                <Link to="/submit-resume">
                  <button className="w-full flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-900 hover:bg-gray-50 transition">
                    <Users className="mr-2 h-4 w-4" />
                    Upload Resume
                  </button>
                </Link>
              </div>
            </motion.div>

            {/* Employers Card */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9, type: "spring" }}
              className="bg-white/90 rounded-2xl shadow-2xl p-8"
            >
              <div className="flex items-center space-x-4 mb-6">
                <div className="bg-green-100 p-3 rounded-full">
                  <Briefcase className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-xl text-gray-700">
                    For Employers
                  </h3>
                  <p className="text-gray-600 text-xs">Hire top talent</p>
                </div>
              </div>
              <Link to="/employers">
                <button className="w-full flex items-center justify-center px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium transition">
                  Post a Job
                  <ArrowRight className="ml-2 h-4 w-4" />
                </button>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroHome;
