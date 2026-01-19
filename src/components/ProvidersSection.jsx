import React from "react";

const providers = [
  {
    name: "Mancala Gaming",
    logo: "https://lemonbet.co/cdn/provider_img/hor/DreamPlay_light.png",
  },
  {
    name: "Vimplay",
    logo: "https://lemonbet.co/cdn/provider_img/hor/NetGame_light.png",
  },
  {
    name: "Pragmatic Play",
    logo: "https://lemonbet.co/cdn/provider_img/hor/KAGaming_light.png",
  },
  {
    name: "Galaxsys",
    logo: "https://lemonbet.co/cdn/provider_img/hor/AmigoGaming.png",
  },
  {
    name: "Infinibet",
    logo: "https://lemonbet.co/cdn/provider_img/hor/gambit_light.png",
  },
  {
    name: "TeDa Gaming",
    logo: "https://lemonbet.co/cdn/provider_img/hor/DYG.png",
  },
  {
    name: "Upgaming",
    logo: "https://lemonbet.co/cdn/provider_img/hor/BGaming_light.png",
  },
  {
    name: "Zugi",
    logo: "https://lemonbet.co/cdn/provider_img/hor/1Spin4Win.png",
  },
  {
    name: "Hacksaw Gaming",
    logo: "https://lemonbet.co/cdn/provider_img/hor/Evoplay_light.png",
  },
  {
    name: "Holi Gaming",
    logo: "https://lemonbet.co/cdn/provider_img/hor/Evoplay_light.png",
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

      <div className="flex items-center gap-4 overflow-x-auto pb-2 scrollbar-hide">
        {providers.map((provider, index) => (
          <div
            key={index}
            data-testid={`provider-${index}`}
            className="flex-shrink-0 px-6 py-3 bg-[#1B1C25] border border-[#3a3a3d] rounded-lg hover:border-[#7bff00] cursor-pointer flex items-center gap-3"
            style={{ transition: "border-color 0.3s" }}
          >
            <img src={provider.logo} className="w-15 h-10" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProvidersSection;


