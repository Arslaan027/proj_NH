import React, { useState } from "react";
import { BsCalendar2Check } from "react-icons/bs";
import { IoExpandSharp } from "react-icons/io5";
import { useInView } from "react-intersection-observer";
import CountUp from "react-countup";
import PendingLeavesFromDesktop from "../../Models/PendingLeavesFromDesktop";

const PendingJobs = ({ pendingJobs, pendingJobList }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [ref, inView] = useInView({ triggerOnce: true });
  const [startCount, setStartCount] = useState(false);
  // Trigger count up when in view
  React.useEffect(() => {
    if (inView) setStartCount(true);
  }, [inView]);
  return (
    <>
      {/* Card */}
      <div className="relative px-1 py-2" ref={ref}>
        {/* Background Icon */}
        <BsCalendar2Check
          size={110}
          className="absolute top-1 right-4 text-gray-300 opacity-20"
        />

        {/* Expand Button */}
        <button
          className="absolute top-2 right-2 z-20 text-gray-500 hover:text-gray-700 transition md:block hidden"
          onClick={() => setIsOpen(true)}
        >
          <IoExpandSharp size={18} />
        </button>

        {/* Foreground content */}
        <div className="flex flex-col gap-1 items-center justify-between relative z-10 h-auto mt-1">
          <div className="flex items-center justify-center">
            <h2 className="text-sm text-gray-800/70 font-roboto text-center">
              Pending Jobs
            </h2>
          </div>

          <p className="text-3xl font-bold text-center font-roboto text-gray-600/70 tracking-wide">
            {startCount ? <CountUp end={pendingJobs} duration={1.5} /> : 0}
          </p>

          <p className="text-xs text-gray-500/70 font-roboto text-center">
            Not on the Website
          </p>
        </div>
      </div>

      {/* Modal */}
      <PendingLeavesFromDesktop
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        data={pendingJobList}
      />
    </>
  );
};

export default PendingJobs;
