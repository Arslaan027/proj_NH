import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, User } from "lucide-react";
import JoinModal from "../Models/JoinModal";
import AppliedJobsModal from "../Models/AppliedJobsModal";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAppliedJobsOpen, setIsAppliedJobsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navigation = [
    { name: "Home", Link: "/" },
    { name: "Jobs", Link: "/jobs" },
    { name: "About", Link: "/about" },
    { name: "Employers", Link: "/employers" },
    { name: "Contact", Link: "/contact" },
  ];

  const isActive = (Link) => location.pathname === Link;

  // ✅ Correct Logout Handler
  const handleLogout = () => {
    localStorage.removeItem("userId");
    localStorage.removeItem("userName");
    navigate("/"); // redirect to home (optional)
    window.location.reload(); // refresh UI to reflect logout
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <img
              src="/favicon.png"
              alt="NextHire Logo"
              className="h-12 w-12 object-contain rounded-lg"
            />
            <div className="flex flex-col leading-tighter -ml-2">
              <span className="text-2xl font-bold text-gray-900">
                Next<span className="text-primary">Hire</span>
              </span>
              <span className="text-[10px] ml-0.5 text-gray-600 -mt-1">
                Recruitment
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.Link}
                className={`text-sm font-medium transition-colors ${
                  isActive(item.Link)
                    ? "text-primary border-b-2 border-green-600"
                    : "text-gray-700 hover:text-green-600"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            <Link to="/submit-resume">
              <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-900 hover:bg-gray-50 transition">
                Submit Resume
              </button>
            </Link>

            {!localStorage.getItem("userId") && !localStorage.getItem("userName") ? (
              <button
                onClick={() => setIsModalOpen(true)}
                className="flex items-center px-4 py-2 text-sm font-medium rounded-lg bg-primary hover:bg-green-700 text-white transition"
              >
                <User className="h-4 w-4 mr-2" />
                Join Us
              </button>
            ) : (
              <button
                onClick={handleLogout} // ✅ correct callback reference
                className="flex items-center px-4 py-2 text-sm font-medium rounded-lg bg-primary hover:bg-green-700 text-white transition"
              >
                <User className="h-4 w-4 mr-2" />
                Log Out
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.Link}
                  className={`text-sm text-center font-medium ${
                    isActive(item.Link) ? "text-green-700" : "text-gray-700"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}

              <div className="flex flex-col space-y-2 pt-4 border-t">
                <Link to="/submit-resume" onClick={() => setIsMenuOpen(false)}>
                  <button className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-900 hover:bg-gray-50 transition">
                    Submit Resume
                  </button>
                </Link>

                {!localStorage.getItem("userId") && !localStorage.getItem("userName") ? (
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="w-full flex items-center justify-center px-4 py-2 text-sm font-medium rounded-lg bg-primary hover:bg-green-700 text-white transition"
                  >
                    <User className="h-4 w-4 mr-2" />
                    Join Us
                  </button>
                ) : (
                  <button
                    onClick={handleLogout} // ✅ fixed here too
                    className="w-full flex items-center justify-center px-4 py-2 text-sm font-medium rounded-lg bg-primary hover:bg-green-700 text-white transition"
                  >
                    <User className="h-4 w-4 mr-2" />
                    Log Out
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Modals */}
      <JoinModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <AppliedJobsModal
        isOpen={isAppliedJobsOpen}
        onClose={() => setIsAppliedJobsOpen(false)}
      />
    </header>
  );
};

export default Navbar;
