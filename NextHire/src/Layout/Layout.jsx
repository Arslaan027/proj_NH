import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

export const AppLayout = () => {
  return (
    <div className="flex h-screen overflow-hidden relative">
      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <Navbar />
        <Outlet />
        <Footer />
      </main>
    </div>
  );
};
