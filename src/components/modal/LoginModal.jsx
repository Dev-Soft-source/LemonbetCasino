import React from "react";
import { X, EyeOff } from "lucide-react";

const LoginModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-none p-4">
      {/* Click outside to close */}
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative w-full max-w-2xl bg-none rounded-[32px] overflow-hidden flex flex-col md:flex-row ">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-50 text-gray-300 hover:text-white transition"
        >
          <X size={24} />
        </button>

        {/* Left side gradient + character */}
        <div className="relative rounded-tl-[30px] rounded-bl-[30px] w-full md:w-1/2 h-[46vh] mt-[2vh] bg-gradient-to-br from-[#d4fc79] to-[#96e6a1] flex items-end ">
          <img
            src="https://res.cloudinary.com/dlqirm28c/image/upload/v1768920137/cute-girl-DJMXA-Bp_eorhyw.png"
            alt="Character"
            className="w-full object-contain"
          />
        </div>

        {/* Right side form */}
        <div className="relative  w-full md:w-[55%] bg-[#0f111a] p-12 flex flex-col justify-center">
          {/* Header */}
          {/* SLANTED DIVIDER */}
          <div className="absolute left-[-40px] -top-3 -bottom-3 rounded-tl-[40px] rounded-bl-[40px]  w-[70px] bg-[#0f111a] rotate-[-8deg] origin-right"></div>

          {/* Header */}
          <div className="flex items-center gap-2 mb-8 relative z-10">
            <span className="text-2xl">🍋</span>
            <span className="text-white font-bold text-2xl tracking-tight">
              Lemonbet
            </span>
            <div className="h-4 w-[1px] bg-gray-600 mx-2" />
            <span className="text-gray-400 text-lg">Login</span>
          </div>

          {/* Title */}
          <h2 className="text-white text-3xl font-bold mb-8 relative z-10">
            Good to see you!
          </h2>

          {/* Form */}
          <form className="space-y-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Username"
                className="w-full bg-[#13151b] border border-white/10 rounded-xl px-4 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-[#7bff00]/40 transition-colors"
              />
            </div>

            <div className="relative">
              <input
                type="password"
                placeholder="Password"
                className="w-full bg-[#13151b] border border-white/10 rounded-xl px-4 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-[#7bff00]/40 transition-colors"
              />
              <button
                type="button"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
              >
                <EyeOff size={20} />
              </button>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-4 mt-4 bg-gradient-to-b from-[#bdfc2b] to-[#9fd800] text-black font-black rounded-xl uppercase tracking-wider hover:brightness-110 active:scale-[0.98] transition-all shadow-[0_4px_15px_rgba(123,255,0,0.3)]"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
