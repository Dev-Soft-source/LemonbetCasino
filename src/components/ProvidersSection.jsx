import React from "react";

const providers = [
  {
    name: "Dream Play",
    logo: "https://res.cloudinary.com/dlqirm28c/image/upload/v1768849461/DreamPlay_light_ehzak5.png",
  },
  {
    name: "Evo Play",
    logo: "https://res.cloudinary.com/dlqirm28c/image/upload/v1768849555/Evoplay_light_1_yowdvq.png",
  },
  {
    name: "Gambit",
    logo: "https://res.cloudinary.com/dlqirm28c/image/upload/v1768849556/gambit_light_hmbymu.png",
  },
  {
    name: "B Gaming",
    logo: "https://res.cloudinary.com/dlqirm28c/image/upload/v1768849569/BGaming_light_mxeo6n.png",
  },
  {
    name: "DVG",
    logo: "https://res.cloudinary.com/dlqirm28c/image/upload/v1768849569/DYG_i7cppq.png",
  },
  {
    name: "1 Spin Win",
    logo: "https://res.cloudinary.com/dlqirm28c/image/upload/v1768849570/1Spin4Win_yicey7.png",
  },
  {
    name: "Amigo Gaming",
    logo: "https://res.cloudinary.com/dlqirm28c/image/upload/v1768849570/AmigoGaming_o0s4m5.png",
  },
  {
    name: "KA Gaming",
    logo: "https://res.cloudinary.com/dlqirm28c/image/upload/v1768849571/KAGaming_light_rvgag3.png",
  },
  {
    name: "Net Game",
    logo: "https://res.cloudinary.com/dlqirm28c/image/upload/v1768849574/NetGame_light_jzrgsr.png",
  },
  {
    name: "Pate Play",
    logo: "https://res.cloudinary.com/dlqirm28c/image/upload/v1768849813/PatePlay_light_azqjl0.png",
  },
  {
    name: "holi",
    logo: "https://res.cloudinary.com/dlqirm28c/image/upload/v1768850489/Holi_vjtiyn.png",
  },
  {
    name: "Netent",
    logo: "https://res.cloudinary.com/dlqirm28c/image/upload/v1768850490/Netent_jzlkgm.png",
  },
  {
    name: "Push Gaming",
    logo: "https://res.cloudinary.com/dlqirm28c/image/upload/v1768850491/Pushgaming_light_za19nv.png",
  },
  {
    name: "Game Beat",
    logo: "https://res.cloudinary.com/dlqirm28c/image/upload/v1768850492/GameBeat_light_g95cld.png",
  },
  {
    name: "LIve Vegas",
    logo: "https://res.cloudinary.com/dlqirm28c/image/upload/v1768850588/LiveVegas_light_nh1rn6.png",
  },
  {
    name: "Imagine Live",
    logo: "https://res.cloudinary.com/dlqirm28c/image/upload/v1768850624/ImagineLive_light_yrhouf.png",
  },
  {
    name: "Hacksaw Gaming",
    logo: "https://res.cloudinary.com/dlqirm28c/image/upload/v1768850640/Hacksaw_light_ftftvm.png",
  },
];

const ProvidersSection = () => {
  return (
    <section
      data-testid="providers-section"
      className="px-12 py-6 border-t border-[#3a3a3d]  bg-[#1B1C25] rounded-t-2xl"
    >
      <div className="flex items-center justify-between mb-4">
        <h2
          className="text-3xl font-bold text-white"
          style={{ fontFamily: "Work Sans, sans-serif" }}
        >
          Providers
        </h2>

        <button
          data-testid="providers-show-all"
          className="text-sm text-gray-400 border border-gray-400 px-4 py-2 rounded-md hover:bg-gray-800 font-semibold  bg-[#1a1c1e] "
          style={{ transition: "color 0.3s" }}
        >
          SHOW ALL
        </button>
      </div>

      <div className="relative">
        <div
          className="flex items-center gap-4 overflow-x-auto pb-2 scroll-smooth"
          style={{ 
            scrollbarColor: '#7bff00 rgba(27, 28, 37, 0.3)',
            scrollbarWidth: 'thin',
          }}
        >
          {providers.map((provider, index) => (
            <div
              key={index}
              className="flex-shrink-0 px-6 py-3 mb-2 bg-[#1B1C25] border border-[#3a3a3d] rounded-lg hover:border-[#7bff00] cursor-pointer flex items-center gap-3"
              style={{ transition: "border-color 0.3s" }}
            >
              <img src={provider.logo} alt={provider.name} className="w-15 h-10 object-contain" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProvidersSection;


