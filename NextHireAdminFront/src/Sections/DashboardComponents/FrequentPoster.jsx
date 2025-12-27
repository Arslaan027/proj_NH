import React, { useEffect, useState } from "react";
import { BiUser } from "react-icons/bi";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

const FrequentPoster = ({ frequentPoster, loading }) => {
  const present = frequentPoster;
  const [ref, inView] = useInView({ triggerOnce: true });
  const [startCount, setStartCount] = useState(false);

  useEffect(() => {
    if (inView) setStartCount(true);
  }, [inView]);

  return (
    <div className="relative px-2 py-1" ref={ref}>
      {/* Faded background icon */}
      <BiUser
        size={140}
        className="absolute top-1 right-2 text-gray-300 opacity-20"
      />

      {/* Foreground content */}
      <div className="flex flex-col gap-1 items-center justify-between relative z-10 h-auto mt-1">
        <div className="flex items-center justify-center">
          <h2 className="text-sm text-gray-800/70 font-roboto text-center">
            Frequent Posters
          </h2>
        </div>

        <p className="text-3xl font-bold text-center font-roboto text-green-600/70 tracking-wide">
          {startCount ? <CountUp end={present} duration={1.5} /> : 0}
        </p>

        <p className="text-xs text-gray-500/70 font-roboto text-center">
          Most Posting Company
        </p>
      </div>
    </div>
  );
};

export default FrequentPoster;
