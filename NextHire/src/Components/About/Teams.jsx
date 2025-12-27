import React from "react";
import { motion } from "framer-motion";

const Teams = () => {
  const team = [
    {
      name: "Visarion Creanga",
      role: "CEO & Founder",
      bio: "the face of client and candidate engagement, brings energy, precision, and a personal touch to every interaction. With a deep understanding of sector-specific needs—from warehousing and logistics to commercial and IT—he ensures that every placement is strategic, compliant, and built to last.",
      avatar: "VC",
    },
    {
      name: "Mohammad Ashique Mallick",
      role: "Head of Technology",
      bio: "oversees the engine room of the business—driving operational strategy, financial oversight, and infrastructure development. From managing internal systems to ensuring smooth delivery across all departments, he keeps the company running with efficiency, foresight, and a commitment to scalable growth.",
      avatar: "MAC",
    },
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2, duration: 0.6 },
    }),
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Meet Our Leadership Team
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            The experienced professionals dedicated to your success
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-8">
          {team.map((member, index) => (
            <motion.div
              key={index}
              className="text-center max-w-xs"
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              custom={index}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <motion.div
                className="w-32 h-32 bg-primary rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold"
                // whileHover={{ rotate: 360 }}
                transition={{ duration: 0.8 }}
              >
                {member.avatar}
              </motion.div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {member.name}
              </h3>
              {/* <p className="text-primary font-medium mb-4">{member.role}</p> */}
              <p className="text-gray-600 leading-relaxed">{member.bio}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Teams;
