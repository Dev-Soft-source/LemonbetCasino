import React, { useState, useEffect } from "react";
import { Home, Trophy, Box, Rocket, Disc, Gamepad2, Gift, Zap } from "lucide-react";
import { Link, useLocation } from "react-router-dom"; // Added useLocation
import { PATHS } from "../features/navigation/paths";

const Sidebar = () => {
  const [time, setTime] = useState(new Date());
  const location = useLocation();

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  
  const navItems = [
    { icon: Home, label: "Home", path: PATHS.home },
    { icon: Trophy, label: "Sport", path: PATHS.sport },
    { icon: Gamepad2, label: "Casino", path: PATHS.casino },
    { icon: Box, label: "Slots", path:PATHS.slots },
    { icon: Gift, label: "Promotions", },
    { icon: Zap, label: "Fast Games", path:PATHS.games },
  ];
  return (
    <aside className="fixed left-0 mt-16 top-0 h-[93vh] w-20 bg-[#15171e] flex flex-col items-center py-8 z-50">
      <div className="flex flex-col gap-5">
        {navItems.map((item, index) => {

          const isActive = location.pathname === item.path;

          return (
            <Link
              to={item.path}
              key={index}
              className={`p-3 rounded-2xl border-2 flex items-center justify-center transition-all duration-300 ${
                isActive
                  ? "border-[#7bff00] text-[#7bff00] shadow-[0_0_15px_rgba(123,255,0,0.2)]"
                  : "border-[#2a2d37] text-gray-500 hover:border-gray-600"
              }`}
            >
              <item.icon
                className={`w-7 h-7 ${isActive ? "drop-shadow-[0_0_3px_#7bff00]" : ""}`}
              />
            </Link>
          );
        })}

        
      </div>

      <div className="mt-auto flex flex-col items-center text-center px-2">
        <div className="text-white text-[11px] font-bold leading-tight">
          {time.toLocaleDateString("en-GB", { weekday: "long" })}
        </div>
        <div className="text-white text-[11px] font-bold leading-tight mb-1">
          {time.toLocaleDateString("en-GB").replace(/\//g, ".")}
        </div>
        <div className="text-[#7bff00] text-2xl font-medium tracking-tighter">
          {time.toLocaleTimeString("en-GB", {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
