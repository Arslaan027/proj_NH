import React, { useState } from "react";
import { Button, InputOtp } from "@heroui/react";
import { IoMdPersonAdd } from "react-icons/io";
import { motion, AnimatePresence } from "framer-motion";

const ViewDocumentPassCodeModel = ({
  setShowPasscodeModal,
  selectedDocUrl,
}) => {
  const [otp, setOtp] = useState("");

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="z-50 flex justify-center items-center fixed inset-0 bg-black/10 backdrop-blur-sm"
      >
        <motion.div
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 30, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="bg-white p-6 rounded-xl shadow-xl w-80"
        >
          <h3 className="text-lg font-semibold mb-4">Enter 4-digit passcode</h3>

          <div className="flex">
            <InputOtp length={4} value={otp} onValueChange={setOtp} />
          </div>

          <div className="flex justify-end gap-2 mt-4">
            <Button
              size="sm"
              className="px-3 py-1 rounded-md bg-gray-200 hover:bg-gray-300"
              onClick={() => {
                setShowPasscodeModal(false);
                setOtp("");
              }}
            >
              Cancel
            </Button>

            <Button
              className="bg-primary text-background"
              size="sm"
              onClick={() => {
                if (otp === "9621") {
                  window.open(
                    `https://api.nexthirerecruitment.co.uk${selectedDocUrl}`,
                    "_blank"
                  );
                  setShowPasscodeModal(false);
                  setOtp("");
                } else {
                  alert("Incorrect passcode");
                }
              }}
            >
              <IoMdPersonAdd className="mr-1" /> Submit
            </Button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ViewDocumentPassCodeModel;
