import React, { useContext, useState } from "react";
import { motion } from "framer-motion";
import AuthContext from "../Utils/AuthContext";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { ReactNotifications, Store } from "react-notifications-component";
import "react-notifications-component/dist/theme.css";
import loginImage from "../Media/login.png";
import { Button } from "@heroui/react";

const Login = () => {
  const { login } = useContext(AuthContext);
  const [formData, setFormData] = useState({ empId: "", password: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await login(formData.empId, formData.password);
      setFormData({ empId: "", password: "" });
      navigate("/");
    } catch (err) {
      Store.addNotification({
        title: "Login Failed",
        message: "Invalid Employee ID or Password",
        type: "danger",
        insert: "top",
        container: "top-right",
        animationIn: ["animate__animated", "animate__fadeIn"],
        animationOut: ["animate__animated", "animate__fadeOut"],
        dismiss: {
          duration: 3000,
          onScreen: true,
        },
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-3 bg-white overflow-hidden">
      <ReactNotifications />
      <div className="absolute top-0 left-0 flex items-center space-x-1 hidden md:block">
        <div className="px-6 py-3 flex items-center gap-1 justify-center border-b-gray-200">
          <div className="relative w-18">
            <img
              src="/favicon.svg"
              alt="Logo"
              className="w-14 object-contain rounded-full"
            />
            <span className="absolute inset-0 rounded-full animate-pulse bg-white/5" />
          </div>
          <h1 className=" text-left text-2xl font-bold tracking-wide leading-tight whitespace-nowrap font-roboto text-gray-700/60">
            Monito<span className="text-[#2bb24d]">Next</span>
            <br />
            <span className="block text-xs font-medium text-gray-500/40 tracking-normal -mt-2">
              Monitoring Dashboard
            </span>
          </h1>
        </div>
      </div>

      {/* Left side image */}
      <div className="hidden md:flex items-center justify-center md:col-span-2">
        <img
          src={loginImage}
          alt="Login illustration"
          className="w-3/5 h-auto object-contain"
        />
      </div>

      {/* Right side form */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col justify-center px-8 py-12 md:px-10 border-1 border-black/30 md:col-span-1 m-4 rounded-2xl"
      >
        <div className="max-w-xl w-full mx-auto space-y-7">
          <h2 className="text-4xl font-semibold text-[#11254A]/60 text-left">
            Welcome Back :)
          </h2>
          <p className="text-sm text-gray-500 text-left">
            Welcome to the NextHire Portal Manager, your one-stop destination
            for all Job management features.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="empId"
              placeholder="Admin Id / Email"
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-1 focus:ring-[#2bb24d]"
              value={formData.empId}
              onChange={handleInputChange}
              required
            />
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                className="w-full p-3 border rounded-xl focus:outline-none focus:ring-1 focus:ring-[#2bb24d]"
                value={formData.password}
                onChange={handleInputChange}
                required
              />
              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2"
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? (
                  <FaEyeSlash className="text-gray-500" />
                ) : (
                  <FaEye className="text-gray-500" />
                )}
              </button>
            </div>

            <div className="flex items-center justify-between text-sm text-gray-600">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  className="accent-[#11254A] rounded-md"
                />
                Remember Me
              </label>
              <a href="#" className="hover:underline text-primary">
                Forgot Password?
              </a>
            </div>
            <div className="flex gap-2 justify-left mt-10">
              <Button
                type="submit"
                disabled={isLoading}
                className="px-6 py-2 bg-primary hover:bg-primary/20 hover:text-black text-white rounded-full text-sm transition duration-300"
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <svg
                      className="animate-spin h-4 w-4 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v8H4z"
                      ></path>
                    </svg>
                    Logging In...
                  </div>
                ) : (
                  "Login"
                )}
              </Button>

              <button
                type="button"
                className="px-6 py-2 border border-[#2bb24d] text-[#2bb24d] rounded-full text-sm  transition"
              >
                Create Account
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
