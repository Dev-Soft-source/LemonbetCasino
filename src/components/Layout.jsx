import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { PATHS } from "../features/navigation/paths";
import Header from "./Header";
import Footer from "./Footer";
import Sidebar from "./Sidebar";

export const NAV_ITEMS = [
  {
    icon: "https://res.cloudinary.com/dlqirm28c/image/upload/v1768910156/home_riujsl.png",
    label: "Home",
    path: PATHS.home,
  },
  {
    icon: "https://res.cloudinary.com/dlqirm28c/image/upload/v1768910155/download_qpkals.png",
    label: "Sport",
    path: PATHS.sport,
  },
  {
    icon: "https://res.cloudinary.com/dlqirm28c/image/upload/v1768910155/routlie_fksolv.png",
    label: "Casino",
    path: PATHS.casino,
  },
  {
    icon: "https://res.cloudinary.com/dlqirm28c/image/upload/v1768910155/slots_ypdyp6.png",
    label: "Slots",
    path: PATHS.slots,
  },
  {
    icon: "https://res.cloudinary.com/dlqirm28c/image/upload/v1768910155/fast_lup4dn.png",
    label: "Fast Games",
    path: PATHS.games,
  },
];

export const Layout = ({ children }) => {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[#15171e] flex flex-col">
      <Header />

      <div className="flex flex-1 relative">
        {/* DESKTOP SIDEBAR */}
        <div className="hidden md:block">
          <Sidebar />
        </div>

        {/* CONTENT AREA */}
        <div className="flex-1 w-full md:ml-[4.5rem] mt-[70px] md:mt-[80px] px-1 sm:px-4 overflow-x-hidden">
          <main className="mx-auto py-4 pl-2 pr-2 md:pr-6 md:pl-12">
            {children}
          </main>
          <Footer />
        </div>
      </div>

      {/* MOBILE BOTTOM MENU (HORIZONTAL SIDEBAR) */}
      <div className="md:hidden sticky bottom-0 z-[60] bg-[#1B1C25] border-t border-white/5 px-4 py-3 pb-8">
        <nav className="flex justify-between items-center max-w-md mx-auto">
          {NAV_ITEMS.map((item, index) => {
            const isActive = location.pathname === item.path;

            return (
              <Link
                to={item.path}
                key={index}
                className={`flex flex-col items-center gap-1 transition-all duration-300 ${
                  isActive ? "scale-110" : "opacity-60"
                }`}
              >
                <div
                  className={`p-2 rounded-xl border-2 transition-all ${
                    isActive
                      ? "border-[#7bff00] shadow-[0_0_10px_rgba(123,255,0,0.2)]"
                      : "border-transparent"
                  }`}
                >
                  <img
                    src={item.icon}
                    alt={item.label}
                    className={`w-6 h-6 transition-all ${
                      isActive
                        ? "brightness-0 invert sepia saturate-[500%] hue-rotate-[75deg]"
                        : "brightness-0 invert contrast-75"
                    }`}
                  />
                </div>
                <span
                  className={`text-[10px] font-bold tracking-tight ${
                    isActive ? "text-[#7bff00]" : "text-gray-500"
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
};
