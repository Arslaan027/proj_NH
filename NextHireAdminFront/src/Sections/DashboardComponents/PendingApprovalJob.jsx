import React from "react";
import event from "../../Media/event.svg";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const PendingApprovalJob = ({ pendingJobList }) => {
  return (
    <div className="relative px-5 py-6 bg-white rounded-2xl">
      {/* Background SVG */}
      <img
        src={event}
        alt="Event"
        className="absolute -right-8 top-2 w-80 opacity-10 pointer-events-none select-none"
      />

      {/* Foreground content */}
      <div className="relative z-10 flex flex-col gap-4 select-none">
        <div className="space-y-3 max-h-[248px] overflow-y-auto pr-2">
          {pendingJobList?.data?.map((job, index) => (
            <AnimatedEventCard
              key={job.id || index}
              event={job}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

// 👇 Component for animation using Framer Motion
const AnimatedEventCard = ({ event, delay }) => {
  const { ref, inView } = useInView({ triggerOnce: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.2, delay }}
      className="border-l-4 border-primary/50 pl-4 py-1.5 bg-blue-50/10 rounded-md"
    >
      <p className="text-sm text-gray-700 font-semibold font-roboto">
        {event.JobTitle} — {event.CompanyName}
      </p>
      <p className="text-xs text-gray-500 italic mt-0.5 font-roboto">
        📍 {event.JobLocation}
      </p>
    </motion.div>
  );
};

export default PendingApprovalJob;
