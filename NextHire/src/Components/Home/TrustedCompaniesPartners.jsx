import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const brandLogos = [
  { src: "/brand-logos/aura.png", alt: "aura logo" },
  { src: "/brand-logos/cakesandbakes.png", alt: "cakesandbakes logo" },
  { src: "/brand-logos/hyderabadwalapng.png", alt: "hyderabadwala logo" },
  { src: "/brand-logos/zenith.png", alt: "zenith logo" },
  { src: "/brand-logos/aura.png", alt: "aura logo" },
  { src: "/brand-logos/cakesandbakes.png", alt: "cakesandbakes logo" },
  { src: "/brand-logos/ico.jpg", alt: "ico logo" },
  { src: "/brand-logos/hyderabadwalapng.png", alt: "hyderabadwala logo" },
  { src: "/brand-logos/zenith.png", alt: "zenith logo" },
  { src: "/brand-logos/aura.png", alt: "aura logo" },
  { src: "/brand-logos/cakesandbakes.png", alt: "cakesandbakes logo" },
  { src: "/brand-logos/ico.jpg", alt: "ico logo" },

];

const BrandLogo = ({ src, alt }) => (
  <div className="flex items-center justify-center flex-shrink-0 w-32 mx-4">
    <img
      src={src}
      alt={alt}
      className="w-full h-auto object-contain transition-transform transform hover:scale-110"
    />
  </div>
);

const TrustedCompaniesPartners = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, offset: 10 });
  }, []);

  return (
    <section className="bg-gray-100 py-12 text-center">
      {/* Heading and Paragraph */}
      <div className="text-center mb-6">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
          Our Trusted Partners
        </h2>
        <p className="text-md text-gray-600 max-w-2xl mx-auto">
          We collaborate with top companies worldwide to bring you the best
          opportunities and solutions.
        </p>
      </div>

      {/* Brand Logos Slider */}
      <div className="relative mt-10 overflow-hidden">
        <div className="marquee-wrapper flex items-center">
          <div className="animate-marquee flex items-center">
            {brandLogos.concat(brandLogos).map((logo, index) => (
              <BrandLogo key={index} src={logo.src} alt={logo.alt} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustedCompaniesPartners;
