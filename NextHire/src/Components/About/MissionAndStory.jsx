import React from "react";
import heropic from "../../assets/mission.jpg";
import CountUp from "react-countup";
import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const MissionAndStory = () => {
  const statsRef = useRef(null);
  const isInView = useInView(statsRef, { once: true });
  const [startCount, setStartCount] = useState(false);

  useEffect(() => {
    if (isInView) setStartCount(true);
  }, [isInView]);

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const statVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2, duration: 0.6 },
    }),
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Mission Text */}
          <motion.div
            className=""
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-3xl font-bold text-gray-900 mb-6">
              Our Mission
            </h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Founded in 2025, Next{" "}
              <span className="text-primary">Hire Recruitment</span> emerged
              from a simple belief that the right career opportunity can
              transform lives, and the right talent can transform organisations.
            </p>

            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              We are a small start-up working towards becoming one of the
              leading staffing and recruitment companies, helping every
              candidate find their next career and employers find their next
              hire.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed">
              Our success is not measured just in placements made, but in
              careers launched, teams strengthened, and dreams&nbsp;realised.
            </p>
          </motion.div>

          {/* Image + Stats */}
          <motion.div
            className="space-y-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {/* Image */}
            <motion.div
              className="mb-2 rounded-xl overflow-hidden"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <img
                src={heropic}
                alt="About Us"
                className="w-full h-64 object-cover"
              />
            </motion.div>

            {/* Stats */}
            <div ref={statsRef} className="bg-green-50 rounded-xl p-3">
              <div className="grid grid-cols-4 gap-6">
                {[
                  { end: 1000, label: "Placements", suffix: "+" },
                  { end: 5, label: "Partners", suffix: "+" },
                  { end: 95, label: "Satisfaction", suffix: "%" },
                  { end: 3, label: "Years", suffix: "+" },
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    custom={index}
                    variants={statVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    className="text-center"
                  >
                    <div className="text-2xl font-semibold text-primary mb-1">
                      {startCount && (
                        <CountUp end={stat.end} duration={2} separator="," />
                      )}
                      {stat.suffix}
                    </div>
                    <div className="text-gray-700 text-sm">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MissionAndStory;
