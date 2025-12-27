import { motion, AnimatePresence } from "framer-motion";
import React from "react";

const LeaveApprovalCommentModel = ({
  selectedLeave,
  handleSubmit,
  setComment,
  setSelectedLeave,
  actionType,
  comment,
}) => {
  return (
    <AnimatePresence>
      {selectedLeave && (
        <motion.div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 "
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="bg-white rounded-xl p-6 w-full max-w-md shadow-xl m-4"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <h3 className="text-lg font-semibold mb-2">
              {actionType === "approved" ? "Approve" : "Reject"} Leave Request
            </h3>
            <textarea
              rows={4}
              className="w-full border rounded-md p-2 mb-4"
              placeholder="Add comment..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => {
                  setSelectedLeave(null);
                  setComment("");
                }}
                className="px-4 py-2 bg-gray-300 hover:bg-gray-400 rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                className={`px-4 py-2 rounded-lg text-white ${
                  actionType === "approved"
                    ? "bg-green-600 hover:bg-green-700"
                    : "bg-red-600 hover:bg-red-700"
                }`}
              >
                Confirm
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LeaveApprovalCommentModel;
