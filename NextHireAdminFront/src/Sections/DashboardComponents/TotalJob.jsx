import React, { useEffect, useState } from "react";
import { PiUsersBold } from "react-icons/pi";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { motion, AnimatePresence } from "framer-motion";

const TotalJob = ({ totalJobs }) => {
  const [ref, inView] = useInView({ triggerOnce: true });
  const [startCount, setStartCount] = useState(false);

  useEffect(() => {
    if (inView) setStartCount(true);
  }, [inView]);

  return (
    <div className="relative px-2 py-1" ref={ref}>
      {/* Faded background icon */}
      <PiUsersBold
        size={130}
        className="absolute top-1 right-2 text-gray-300 opacity-20"
      />

      {/* Foreground content */}
      <div className="flex flex-col gap-1 items-center justify-between relative z-10 h-auto mt-1">
        <div className="flex items-center justify-center">
          <h2 className="text-sm text-gray-800/70 font-roboto text-center">
            Total Job
          </h2>
        </div>

        <AnimatePresence>
          {startCount && (
            <motion.p
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="text-3xl font-bold text-center font-roboto text-gray-800/70 tracking-wide"
            >
              <CountUp end={totalJobs} duration={1.2} />
            </motion.p>
          )}
        </AnimatePresence>

        <p className="text-xs text-gray-500/70 font-roboto text-center">
          Jobs Database Holds
        </p>
      </div>
    </div>
  );
};

export default TotalJob;
