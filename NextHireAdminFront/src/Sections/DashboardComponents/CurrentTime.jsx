import React, { useEffect, useState } from "react";
import { IoIosTimer } from "react-icons/io";
import { motion, AnimatePresence } from "framer-motion";

const CurrentTime = () => {
  const [ukTime, setUkTime] = useState("");
  const [start, setStart] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();

      // UK time (GMT or BST automatically handled)
      const uk = now.toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        timeZone: "Europe/London",
      });

      setUkTime(uk);
      setStart(true);
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative px-2 py-1">
      {/* Background icon */}
      <IoIosTimer
        size={130}
        className="absolute top-1 right-2 text-gray-300 opacity-20"
      />

      {/* Foreground content */}
      <div className="flex flex-col gap-1 items-center justify-between relative z-10 h-auto mt-1">
        <h2 className="text-sm text-gray-800/70 font-roboto text-center">
          Current Time (UK)
        </h2>

        <AnimatePresence>
          {start && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <p className="text-2xl mt-0.5 font-bold text-gray-800/70 font-roboto">
                {ukTime}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <p className="text-xs text-gray-500/70 font-roboto text-center mt-0.5">
          Time is Money
        </p>
      </div>
    </div>
  );
};

export default CurrentTime;
