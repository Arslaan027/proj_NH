import React, { useEffect, useState } from "react";
import { LuTimerOff } from "react-icons/lu";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

const BlacklistedCompanies = ({ blacklistedCompanies }) => {
  const Banned = blacklistedCompanies;

  const [ref, inView] = useInView({ triggerOnce: true });
  const [startCount, setStartCount] = useState(false);

  useEffect(() => {
    if (inView) setStartCount(true);
  }, [inView]);

  return (
    <div className="relative px-2 py-1" ref={ref}>
      {/* Faded background icon */}
      <LuTimerOff
        size={110}
        className="absolute top-1 right-4 text-gray-300 opacity-20"
      />

      {/* Foreground content */}
      <div className="flex flex-col gap-1 items-center justify-between relative z-10 h-auto mt-1">
        <div className="flex items-center justify-center">
          <h2 className="text-sm text-gray-800/70 font-roboto text-center">
            Black Listed Comp...
          </h2>
        </div>

        <p className="text-3xl font-bold text-center font-roboto text-red-600/70 tracking-wide">
          {startCount ? <CountUp end={Banned} duration={1.5} /> : 0}
        </p>

        <p className="text-xs text-gray-500/70 font-roboto text-center">
          Banned Corporations
        </p>
      </div>
    </div>
  );
};

export default BlacklistedCompanies;
