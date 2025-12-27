import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@heroui/react";

const BlacklistConfirmationModal = ({
  isOpen,
  onClose,
  onConfirm,
  companyName,
}) => {
  if (!companyName) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[1000] flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleBackdropClick} // close when clicking outside
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Modal */}
          <motion.div
            className="relative bg-white rounded-xl shadow-xl w-[90vw] max-w-md p-6 z-[1001]"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
          >
            <h2 className="text-lg font-semibold mb-4">Confirm Action</h2>
            <p className="mb-6">
              Are you sure you want to{" "}
              {companyName?.IsBlackListed ? "restore" : "blacklist"} the company{" "}
              <strong>{companyName?.CompanyName}</strong>?
            </p>

            <div className="flex justify-end gap-3">
              <Button size="sm" variant="flat" onPress={onClose}>
                Cancel
              </Button>
              <Button
                size="sm"
                className={
                  companyName?.IsBlackListed
                    ? "bg-green-500 text-white"
                    : "bg-red-500 text-white"
                }
                onPress={onConfirm}
              >
                {companyName?.IsBlackListed ? "Restore" : "Blacklist"}
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default BlacklistConfirmationModal;
