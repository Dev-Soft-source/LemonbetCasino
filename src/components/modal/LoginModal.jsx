import React from "react";
import { X, EyeOff } from "lucide-react";

const LoginModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div
        className="absolute inset-0  "
        onClick={onClose}
      />
      <div className="relative w-full max-w-4xl bg-[#1a1c24] rounded-[40px] overflow-hidden flex flex-col md:flex-row shadow-2xl border border-white/5">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-50 text-gray-400 hover:text-white transition-colors"
        >
          <X size={24} />
        </button>

        <div className="relative w-full md:w-1/2 min-h-[400px] bg-gradient-to-br from-[#d4fc79] to-[#96e6a1] flex items-center justify-center overflow-hidden">
          <img
            src="https://res.cloudinary.com/dlqirm28c/image/upload/v1768920137/cute-girl-DJMXA-Bp_eorhyw.png"
            alt="Welcome character"
            className="w-4/5 h-4/5 object-contain z-10"
          />

          <div className="absolute inset-0 bg-white/20 blur-3xl rounded-full scale-75" />
        </div>

        <div className="w-full md:w-1/2 [clip-path:polygon(0_0,100%_0,100%_100%,20px_100%)] bg-[#1b1d26] p-12 flex flex-col justify-center">
          {/* Logo and Header */}
          <div className="flex items-center gap-2 mb-8">
            <div className="flex items-center gap-1">
              <span className="text-2xl">🍋</span>
              <span className="text-white font-bold text-2xl tracking-tight">
                Lemonbet
              </span>
            </div>
            <div className="h-4 w-[1px] bg-gray-600 mx-2" />
            <span className="text-gray-400 text-lg">Login</span>
          </div>

          <h2 className="text-white text-3xl font-bold mb-8">
            Glad to see you!
          </h2>

          <form className="space-y-4 ">
            <div className="relative">
              <input
                type="text"
                placeholder="Username"
                className="w-full bg-[#13151b] border border-white/5 rounded-xl px-4 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-[#7bff00]/50 transition-colors"
              />
            </div>

            <div className="relative">
              <input
                type="password"
                placeholder="Password"
                className="w-full bg-[#13151b] border border-white/5 rounded-xl px-4 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-[#7bff00]/50 transition-colors"
              />
              <button
                type="button"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
              >
                <EyeOff size={20} />
              </button>
            </div>

            <button
              type="submit"
              className="w-full py-4 mt-4 bg-gradient-to-b from-[#c5f82a] to-[#a3d900] text-black font-black rounded-xl uppercase tracking-wider hover:brightness-110 active:scale-[0.98] transition-all shadow-[0_4px_15px_rgba(123,255,0,0.3)]"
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
