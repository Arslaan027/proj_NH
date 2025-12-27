import React, { useEffect, useState } from "react";
import { BsStopwatch } from "react-icons/bs";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { IoExpandSharp } from "react-icons/io5";
import InternsModelfromDashboard from "../../Models/InternsModelfromDashboard";

const ActiveJobs = ({ activeJobs, activeJobList }) => {
  const [ref, inView] = useInView({ triggerOnce: true });
  const [startCount, setStartCount] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (inView) setStartCount(true);
  }, [inView]);

  return (
    <div className="relative px-2 py-1" ref={ref}>
      {/* Faded background icon */}
      <BsStopwatch
        size={120}
        className="absolute top-1 right-2 text-gray-300 opacity-20"
      />

      {/* Expand Icon */}
      <button
        onClick={() => setIsOpen(true)}
        className="absolute top-2 right-2 z-[100] text-gray-500 hover:text-gray-700 transition"
      >
        <IoExpandSharp size={18} />
      </button>

      {/* Foreground content */}
      <div className="flex flex-col gap-1 items-center justify-between relative z-10 h-auto mt-1">
        <div className="flex items-center justify-center">
          <h2 className="text-sm text-gray-800/70 font-roboto text-center">
            Active Jobs
          </h2>
        </div>

        <p className="text-3xl font-bold text-center font-roboto text-gray-600/70 tracking-wide">
          {startCount ? <CountUp end={activeJobs} duration={1.5} /> : 0}
        </p>

        <p className="text-xs text-gray-500/70 font-roboto text-center">
          Jobs on the Website
        </p>
      </div>

      <InternsModelfromDashboard
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        data={activeJobList.data}
      />
    </div>
  );
};

export default ActiveJobs;
