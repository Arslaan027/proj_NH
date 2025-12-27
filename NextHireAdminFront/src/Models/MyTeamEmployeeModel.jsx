import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Banknote,
  Clock,
  UserCircle,
  ChevronRight,
  Clipboard,
} from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";

const MyTeamEmployeeModel = ({ selectedMember, setSelectedMember }) => {
  const navigate = useNavigate();

  const handlePunchInClick = () => {
    navigate(`/punchIn`, {
      state: { employee: selectedMember },
    });
  };
  console.log({ selectedMember });

  const handleLeaveRequestClick = () => {
    //==> Navigate to the leave approval page for the selected employee
    navigate(`/leaveapproval/${selectedMember.empId}`);
  };

  return (
    <AnimatePresence>
      {selectedMember && (
        <motion.div
          className="fixed inset-0 bg-black/40 backdrop-blur-md flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="relative w-full max-w-5xl bg-white rounded-2xl shadow-2xl p-8 overflow-hidden m-2"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedMember(null)}
              className="absolute top-4 right-6 text-gray-400 hover:text-red-500 text-2xl font-bold transition-colors"
            >
              <X size={24} />
            </button>

            {/* Header */}
            <div className="flex items-center gap-4 mb-6">
              <UserCircle size={48} className="text-[#11254A]" />
              <div>
                <h3 className="text-2xl font-bold text-[#11254A]">
                  {selectedMember.fullName}
                </h3>
                <p className="text-sm text-gray-500">
                  Employee ID: {selectedMember.empId}
                </p>
              </div>
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Salary Deductions */}
              <div className="group relative rounded-2xl bg-white/50 backdrop-blur-lg border border-gray-200 p-6 shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-[#e0f7fa] to-[#f1f8e9] opacity-20 pointer-events-none" />
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-gradient-to-tr from-green-300 to-green-500 rounded-xl shadow-sm">
                    <Banknote className="text-white w-5 h-5" />
                  </div>
                  <h4 className="text-lg font-bold text-[#11254A]">
                    Salary Deductions
                  </h4>
                </div>
                <p className="text-sm text-gray-700 leading-relaxed">
                  No recent deductions this month. All allowances processed.
                </p>
              </div>

              {/* Punch In Records */}
              <div className="group relative rounded-2xl bg-white/50 backdrop-blur-lg border border-gray-200 p-6 shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-[#ede7f6] to-[#e3f2fd] opacity-20 pointer-events-none" />
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-gradient-to-tr from-blue-400 to-purple-500 rounded-xl shadow-sm">
                    <Clock className="text-white w-5 h-5" />
                  </div>
                  <button
                    onClick={handlePunchInClick} // Handle click to navigate
                    className="flex items-center gap-2 text-lg font-bold text-[#11254A] hover:underline"
                  >
                    Punch In Records
                    <ChevronRight className="w-4 h-4 text-[#11254A]" />
                  </button>
                </div>
                <p className="text-sm text-gray-700 leading-relaxed">
                  Last punch in:{" "}
                  <span className="font-medium text-[#11254A]">09:03 AM</span>{" "}
                  <br />
                  Status:{" "}
                  <span className="font-semibold text-green-600">On Time</span>
                </p>
              </div>

              {/* Leave Request */}
              <div className="group relative rounded-2xl bg-white/50 backdrop-blur-lg border border-gray-200 p-6 shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-[#fff3e0] to-[#ffecb3] opacity-20 pointer-events-none" />
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-gradient-to-tr from-yellow-400 to-yellow-600 rounded-xl shadow-sm">
                    <Clipboard className="text-white w-5 h-5" />
                  </div>
                  <button
                    onClick={handleLeaveRequestClick}
                    className="flex items-center gap-2 text-lg font-bold text-[#11254A] hover:underline"
                  >
                    Requested Leaves
                    <ChevronRight className="w-4 h-4 text-[#11254A]" />
                  </button>
                </div>
                <p className="text-sm text-gray-700 leading-relaxed">
                  No pending leave requests at the moment. <br />
                  Last leave:{" "}
                  <span className="font-medium text-[#11254A]">03/10/2025</span>
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MyTeamEmployeeModel;
