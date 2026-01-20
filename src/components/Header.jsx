import React from "react";
import { Bell, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import LoginModal from "./modal/LoginModal";
const Header = () => {
  const [showLogin, setShowLogin] = React.useState(false);
  return (
    <header className="fixed top-0 w-screen right-0 z-40 bg-[#1B1C25] h-20 flex items-center justify-between px-6  ">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="ml-2 w-8 h-8 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center">
            <span className="text-lg">🍋</span>
          </div>
          <span
            className="text-2xl  font-bold text-[#7bff00]"
            style={{ fontFamily: "Work Sans, sans-serif" }}
          >
            Lemonbet
          </span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button
          data-testid="promotions-button"
          className="px-6 py-2 rounded-full border hidden md:block border-[#7bff00] text-[#7bff00] hover:bg-gray-700 font-semibold"
          style={{ transition: "background-color 0.3s, color 0.3s" }}
        >
          PROMOTIONS
        </button>
        <Link
          to='/logout'
          className="px-4 py-2 border border-[#7bff00] rounded-full ">
          <span className="text-[#7bff00]">5000.00</span>
          <span className="text-white ml-2">ARS</span>
        </Link>
        <button
          className="border border-black rounded-2xl py-2 px-4 font-semibold text-black bg-gradient-to-br from-[#d4fc79] to-[#96e6a1]"
          onClick={() => setShowLogin(true)}
        >
          LOGIN
        </button>
        <LoginModal isOpen={showLogin} onClose={() => setShowLogin(false)} />
      </div>
    </header>
  );
};

export default Header;
