import React, { useState } from "react";
import axios from "axios";
import { registerApi } from "../Utils/APIServices";
import { Eye, EyeOff } from "lucide-react";

const AdminCreation = () => {
  const [formData, setFormData] = useState({
    admin_name: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await axios.post(registerApi, formData);
      setMessage(
        `✅ Success: ${res.data.Message}, Admin ID: ${res.data.admin_id}`
      );
      setFormData({ admin_name: "", email: "", password: "" });
    } catch (err) {
      setMessage(err.response?.data?.Message || "❌ Error creating admin");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="w-full max-w-md p-6 bg-white border-1 rounded-2xl">
        <h2 className="text-2xl font-semibold mb-4 text-center text-black/60">
          Create Admin
        </h2>
        {message && (
          <div
            className={`mb-4 p-2 rounded ${
              message.includes("Success") ? "bg-green-100" : "bg-red-100"
            }`}
          >
            {message}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 font-medium text-black/60">
              Admin Name
            </label>
            <input
              type="text"
              name="admin_name"
              value={formData.admin_name}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-medium text-black/60">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-medium text-black/60">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full border p-2 rounded"
                required
              />
              <button
                type="button"
                className="absolute right-2 top-2 text-gray-500"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="bg-[#2bb24d]/70 text-white px-6 py-2 rounded-xl hover:bg-[#468255]"
              disabled={loading}
            >
              {loading ? "Creating..." : "Create Admin"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminCreation;
