import React from "react";
import { HashRouter, Route, Routes } from "react-router-dom";
import { AppLayout } from "./Layout/Layout";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Employers from "./Pages/Employer";
import Contact from "./Pages/Contact";
import Blog from "./Pages/Blogs";
import Jobs from "./Pages/Jobs";
import SubmitResume from "./Pages/SubmitResume";
import TermsOfBusiness from "./Pages/TermsOfBusiness";

// WhatsApp widget
import { FloatingWhatsApp } from "react-floating-whatsapp";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="" element={<AppLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/employers" element={<Employers />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/submit-resume" element={<SubmitResume />} />
          <Route path="/terms-of-business" element={<TermsOfBusiness />} />
        </Route>
      </Routes>

      {/* WhatsApp Floating Widget */}
      <FloatingWhatsApp
        phoneNumber="+447735748077" 
        accountName="NextHire Recruitment"
        avatar="/favicon.png" 
        chatMessage="Hi there! 👋 How can we help you today?"
        placeholder="Type your message..."
        statusMessage="Typically replies within 10 mins"
        darkMode={false}
        allowEsc
        allowClickAway
        notification
        notificationSound
      />
    </>
  );
};

export default App;
