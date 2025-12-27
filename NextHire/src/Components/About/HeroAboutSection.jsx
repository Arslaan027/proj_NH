import React from "react";
import heropic from "../../assets/about.jpg";

const HeroAboutSection = () => {
  return (
    <section
      className="relative bg-cover bg-center bg-no-repeat h-[85vh] flex items-center justify-center"
      style={{ backgroundImage: `url(${heropic})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-800/60 to-gray-900/60"></div>

      <div className="relative text-center px-4 sm:px-6 lg:px-8 max-w-4xl">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg">
          About Next <span className="text-primary">Hire</span>
        </h1>
        <p className="text-md md:text-xl text-white/90 leading-relaxed mb-8 drop-shadow-md">
          We're more than just a staffing agency. We're your partners in
          building successful careers and thriving organizations through
          meaningful connections and exceptional service.
        </p>
      </div>
    </section>
  );
};

export default HeroAboutSection;
