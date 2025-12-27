import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import { loginApi } from "./APIServices";

// Create the AuthContext
const AuthContext = createContext();

// Custom hook for easier access to the auth context
export const useAuth = () => useContext(AuthContext);

// Create the AuthProvider component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load user from session storage on mount
  useEffect(() => {
    const token = sessionStorage.getItem("token");
    if (token) {
      try {
        const decodedUser = jwtDecode(token);
        setUser(decodedUser);
      } catch (error) {
        console.error("Invalid token:", error);
        sessionStorage.removeItem("token"); // Clear invalid token
      }
    }
    setIsLoading(false);
  }, []);

  // Login function
  const login = async (identifier, password) => {
    try {
      const res = await axios.post(loginApi, {
        identifier,
        password,
      });

      const { token } = res.data;
      sessionStorage.setItem("token", token);

      const decodedUser = jwtDecode(token);
      setUser(decodedUser);
    } catch (error) {
      console.error("Login error:", error);
      throw error;
    }
  };

  // Logout function
  const logout = () => {
    sessionStorage.removeItem("token");
    localStorage.removeItem("previousPayrollSearches");
    setUser(null);
  };

  const isLoggedIn = Boolean(user);

  return (
    <AuthContext.Provider
      value={{ user, isLoading, login, logout, isLoggedIn }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
