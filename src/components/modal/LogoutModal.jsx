import React from "react";
import { User, History, Lock, LogOut, ChevronLeft, Pencil } from "lucide-react";

const LogoutModal = () => {
  const menuItems = [
    { icon: <User size={18} />, label: "INFORMACIÓN DEL USUARIO", active: true },
    { icon: <History size={18} />, label: "HISTORIAL", active: false },
    { icon: <Lock size={18} />, label: "CAMBIAR CONTRASEÑA", active: false },
    { icon: <LogOut size={18} />, label: "CERRAR SESIÓN", active: false },
  ];

  return (
    <div className="mt-12 bg-[#15171e] flex justify-center p-4">
      {/* Main Container */}
      <div className="w-full bg-[#1B1C25] rounded-[32px] border border-white/5 flex flex-col md:flex-row overflow-hidden shadow-2xl animate-slide-up">
        {/* Left Sidebar */}
        <div className="w-full md:w-[350px] p-8 border-r border-white/5">
          <div className="flex items-center gap-3 mb-10 cursor-pointer group">
            <div className="bg-[#1B1C25] p-1.5 rounded-full group-hover:scale-110 transition-transform">
              <ChevronLeft size={20} strokeWidth={3} className="text-[#7bff00]" />
            </div>
            <h2 className="text-white text-2xl font-black tracking-tight">
              Área Personal
            </h2>
          </div>

          <nav className="space-y-3">
            {menuItems.map((item, index) => (
              <button
                key={index}
                className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-bold text-sm transition-all duration-300 ${
                  item.active
                    ? "bg-[#7bff00] text-black shadow-[0_0_20px_rgba(123,255,0,0.4)]"
                    : "bg-[#13151b] text-white hover:bg-[#252833] border border-white/5"
                }`}
              >
                <span
                  className={item.active ? "text-black" : "text-white"}
                >
                  {item.icon}
                </span>
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Right Content Area */}
        <div className="flex-1 p-8 md:p-12">
          <div className="mb-10">
            <h3 className="text-white text-2xl font-bold mb-2">Información del usuario</h3>
            <p className="text-gray-500 text-sm">
              Aquí puedes ver tus datos personales, así como conocer tu saldo
            </p>
          </div>

          {/* Form Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Username Field - Read Only */}
            <div className="space-y-2">
              <label className="text-gray-400 text-xs font-bold ml-1">
                Username:
              </label>
              <div className="w-full bg-[#13151b] border border-white/10 rounded-2xl px-6 py-4 text-white font-medium">
                Pruebacronos
              </div>
            </div>

            {/* Balance Field - Read Only */}
            <div className="space-y-2">
              <label className="text-gray-400 text-xs font-bold ml-1">
                Saldo:
              </label>
              <div className="w-full bg-[#13151b] border border-white/10 rounded-2xl px-6 py-4 font-bold">
                <span className="text-[#7bff00]">5000.00</span>
                <span className="text-white ml-2">ARS</span>
              </div>
            </div>

            {/* Nombre Field - Editable */}
            <div className="space-y-2">
              <label className="text-gray-400 text-xs font-bold ml-1">
                Nombre
              </label>
              <div className="relative group">
                <input
                  type="text"
                  placeholder="Nombre"
                  className="w-full bg-[#13151b] border border-white/10 rounded-2xl px-6 py-4 pr-12 text-white placeholder-gray-700 outline-none transition-all focus:border-[#7bff00]/50"
                />
                <Pencil
                  size={16}
                  className="absolute right-6 top-1/2 -translate-y-1/2 text-white group-hover:text-gray-400 cursor-pointer transition-colors"
                />
              </div>
            </div>

            {/* Apellido Field - Editable */}
            <div className="space-y-2">
              <label className="text-gray-400 text-xs font-bold ml-1">
                Apellido
              </label>
              <div className="relative group">
                <input
                  type="text"
                  placeholder="Apellido"
                  className="w-full bg-[#13151b] border border-white/10 rounded-2xl px-6 py-4 pr-12 text-white placeholder-gray-700 outline-none transition-all focus:border-[#7bff00]/50"
                />
                <Pencil
                  size={16}
                  className="absolute right-6 top-1/2 -translate-y-1/2 text-white group-hover:text-gray-400 cursor-pointer transition-colors"
                />
              </div>
            </div>

            {/* Correo electrónico Field - Editable with Error */}
            <div className="space-y-2">
              <label className="text-gray-400 text-xs font-bold ml-1">
                Correo electrónico
              </label>
              <div className="relative group">
                <input
                  type="email"
                  placeholder="Correo electrónico"
                  className="w-full bg-[#13151b] border border-red-500/50 rounded-2xl px-6 py-4 pr-12 text-white placeholder-gray-700 outline-none transition-all focus:border-red-500/70"
                />
                <Pencil
                  size={16}
                  className="absolute right-6 top-1/2 -translate-y-1/2 text-white group-hover:text-gray-400 cursor-pointer transition-colors"
                />
              </div>
              <p className="text-red-500 text-[10px] font-bold ml-1 uppercase tracking-wider">
                Correo electrónico obligatorio
              </p>
            </div>

            {/* Teléfono Field - Editable */}
            <div className="space-y-2">
              <label className="text-gray-400 text-xs font-bold ml-1">
                Teléfono
              </label>
              <div className="relative group">
                <input
                  type="tel"
                  placeholder="Teléfono"
                  className="w-full bg-[#13151b] border border-white/10 rounded-2xl px-6 py-4 pr-12 text-white placeholder-gray-700 outline-none transition-all focus:border-[#7bff00]/50"
                />
                <Pencil
                  size={16}
                  className="absolute right-6 top-1/2 -translate-y-1/2 text-white group-hover:text-gray-400 cursor-pointer transition-colors"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogoutModal;
