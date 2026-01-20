import React from "react";

const Footer = () => {
  const navLinks = [
    "Home",
    "Sport",
    "Casino",
    "Live Casino",
    "Crash Games",
    "Simple Page",
  ];

  return (
    <footer
      data-testid="footer"
      /* Removed fixed ml-12 mr-6 and added responsive margins/padding */
      className="mt-12  md:ml-12 md:mr-6 rounded-t-2xl py-8 border-t border-[#3a3a3d] bg-[#1B1C25]"
    >
      {/* Navigation Links - flex-wrap allows links to flow to next line on mobile */}
      <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 mb-8 px-4">
        {navLinks.map((link, index) => (
          <a
            key={index}
            href="#"
            data-testid={`footer-link-${link.toLowerCase().replace(/\s+/g, "-")}`}
            className="text-sm text-gray-400 hover:text-[#7bff00] font-medium transition-colors duration-300"
          >
            {link}
          </a>
        ))}
      </div>

      {/* Legal Text - Responsive padding and centered text */}
      <div className="text-center text-[10px] sm:text-xs text-gray-500 space-y-2 max-w-4xl mx-auto px-6">
        <p className="leading-relaxed">
          Representation of this site is provided for persons 18+ only. Gambling
          may be harmful if not controlled. Please gamble responsibly and only
          bet what you can afford.
        </p>
        <p>
          This site is an opportunity to make a bet on the outcome of a sporting
          event.
        </p>
        <p className="mt-4 opacity-70">
          All rights reserved and protected by law © 2025
        </p>
      </div>

      {/* Responsibility Badge */}
      <div className="flex items-center justify-center mt-8 pb-4">
        <div className="flex items-center gap-2 px-4 py-2 bg-[#2a2a2d] rounded-lg border border-[#3a3a3d]">
          <span className="text-xs sm:text-sm text-gray-400">
            Responsibility
          </span>
          <span className="text-base sm:text-lg font-bold text-gray-300">
            18+
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
