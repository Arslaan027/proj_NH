import React, { useRef, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { registerUser, loginUser } from "../Services/apis";

const JoinModal = ({ isOpen, onClose }) => {
  const modalRef = useRef(null);

  const [isLoginMode, setIsLoginMode] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    Name: "",
    Email: "",
    PhoneNumber: "",
    Location: "",
    JobProfile: "",
    Resume: null, // store file instead of URL
    yearOfExp: "",
    Password: "",
  });

  const [loginData, setLoginData] = useState({
    identifier: "",
    password: "",
  });

  const [toast, setToast] = useState({ visible: false, message: "", type: "success" });

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        onClose();
      }
    };
    if (isOpen) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, onClose]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (isLoginMode) {
      setLoginData((prev) => ({ ...prev, [name]: value }));
    } else {
      if (name === "Resume") {
        setFormData((prev) => ({ ...prev, Resume: files[0] }));
      } else {
        setFormData((prev) => ({ ...prev, [name]: value }));
      }
    }
  };

  const showToast = (message, type = "success") => {
    setToast({ visible: true, message, type });
    setTimeout(() => setToast((prev) => ({ ...prev, visible: false })), 2500);
  };

  const handleRegister = async () => {
    setLoading(true);
    try {
      // Prepare formData for file upload
      const payload = new FormData();
      Object.keys(formData).forEach((key) => {
        if (formData[key] !== null) {
          payload.append(key, formData[key]);
        }
      });

      const data = await registerUser(payload, true); // pass true to indicate FormData

      localStorage.setItem("userName", formData.Name);
      localStorage.setItem("userId", data.UserId);

      showToast(data.Message, "success");
      setTimeout(() => onClose(), 1200);
    } catch (err) {
      if (
        err.message.toLowerCase().includes("already exist") ||
        err.message.toLowerCase().includes("conflict")
      ) {
        showToast("User already exists. Please login.", "warning");
        setIsLoginMode(true);
        setLoginData({ identifier: formData.Email, password: "" });
      } else {
        showToast(err.message, "warning");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async () => {
    setLoading(true);
    try {
      const data = await loginUser(loginData);
      localStorage.setItem("userId", data.UserId);
      localStorage.setItem("userName", data.userName);
      showToast(data.Message, "success");
      setTimeout(() => onClose(), 1200);
    } catch (err) {
      showToast(err.message, "warning");
    } finally {
      setLoading(false);
    }
  };

  const registerFields = [
    { name: "Name", label: "Full Name", type: "text" },
    { name: "Email", label: "Email Address", type: "email" },
    { name: "PhoneNumber", label: "Phone Number", type: "text" },
    { name: "Location", label: "Location", type: "text" },
    { name: "JobProfile", label: "Job Profile", type: "text" },
    { name: "Resume", label: "Upload Resume", type: "file" }, // file input
    { name: "yearOfExp", label: "Years of Experience", type: "number" },
    { name: "Password", label: "Password", type: "password" },
  ];

  const loginFields = [
    { name: "identifier", label: "Email or Username", type: "text" },
    { name: "password", label: "Password", type: "password" },
  ];

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 flex items-center justify-center bg-black/30 backdrop-blur-sm z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              ref={modalRef}
              className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 w-full max-w-3xl border border-gray-100 overflow-auto max-h-[90vh] relative m-5"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
            >
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-xl"
              >
                ✕
              </button>

              <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
                {isLoginMode ? "Login to Your Account" : "Create Your Account"}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(isLoginMode ? loginFields : registerFields).map((field) => (
                  <div key={field.name} className="relative">
                    <label
                      htmlFor={field.name}
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      {field.label}
                    </label>
                    <input
                      id={field.name}
                      name={field.name}
                      type={field.type}
                      value={field.type !== "file" ? (isLoginMode ? loginData[field.name] : formData[field.name]) : undefined}
                      onChange={handleChange}
                      className={`w-full px-3 py-2 border border-gray-300 rounded-md text-gray-800 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all outline-none ${
                        field.type === "file" ? "cursor-pointer bg-gray-50" : ""
                      }`}
                      placeholder={field.type !== "file" ? `Enter ${field.label.toLowerCase()}` : ""}
                    />
                  </div>
                ))}
              </div>

              <button
                onClick={isLoginMode ? handleLogin : handleRegister}
                disabled={loading}
                className={`w-full mt-6 py-3 rounded-lg text-white font-medium transition-all ${
                  loading ? "bg-green-400 cursor-not-allowed" : "bg-green-600 hover:bg-green-700"
                }`}
              >
                {loading ? "Please wait..." : isLoginMode ? "Login" : "Register"}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast */}
      <AnimatePresence>
        {toast.visible && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
            className={`fixed bottom-6 left-1/2 transform -translate-x-1/2 px-5 py-3 rounded-lg text-white text-sm font-medium shadow-md z-50 ${
              toast.type === "success"
                ? "bg-green-600"
                : toast.type === "warning"
                ? "bg-yellow-500"
                : "bg-red-600"
            }`}
          >
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default JoinModal;
