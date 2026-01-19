import React from "react";

const categories = [
  {
    title: "Sport",
    subtitle: "Betting",
    image:
      "https://res.cloudinary.com/dlqirm28c/image/upload/v1768840446/football-balls-object-sport-ball-design-football-element-concept-3d-illustration-abstract-football-technology-smartphone-mobile-screen-green-grass-field-online-sport-live-casino-sport-business-photo-r_erc3yj.png",
    assetClass: "right-[-10%] bottom-[-10%]  w-[180%]",
  },
  {
    title: "Live",
    subtitle: "Casino",
    image:
      "https://res.cloudinary.com/dlqirm28c/image/upload/a_hflip/v1768840990/depositphotos_286654732-stock-photo-gambling-theme-roulette-wheel-poker-removebg-preview_sokhgx.png",
    assetClass: "right-[-5%] top-[0%]   w-[150%] rotate-12",
  },
  {
    title: "Slot",
    subtitle: "Games",
    image:
      "https://res.cloudinary.com/dlqirm28c/image/upload/v1768840894/casino-gambling-concept-slot-machine-chips-and-dices-with-neon-lights-3d-illustration-removebg-preview_nqgdht.png",
    assetClass: "right-[-30%] bottom-[0%] w-[160%] ",
  },
  {
    title: "Fast",
    subtitle: "Games",
    image:
      "https://res.cloudinary.com/dlqirm28c/image/upload/a_hflip/v1768841174/Rocket-Casino-Game-removebg-preview_rzd7z6.png",
    assetClass: "right-[-15%] bottom-[-5%] w-[150%] rotate-[0deg]",
  },
];

const GameCategories = () => {
  return (
    <section data-testid="game-categories" className="px-12 py-8 bg-[#0f1113]">
      <div className="grid grid-cols-4 gap-4">
        {categories.map((category, index) => (
          <div
            key={index}
            data-testid={`category-${category.title.toLowerCase()}`}
            className="relative group cursor-pointer rounded-xl overflow-hidden h-44 bg-[#1a1c1e] border border-white/5 hover:scale-[1.02]"
            style={{
              transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
            }}
          >
            {/* Background Smoke/Glow Effect */}
            <div className="absolute inset-0 z-0 overflow-hidden">
              <div className="absolute bottom-[-20%] right-[-10%] w-40 h-40 bg-[#7bff00] opacity-20 blur-[60px] group-hover:opacity-40 transition-opacity duration-500" />
              {/* Lightning/Electric effect overlay placeholder */}
              <div className="absolute inset-0 opacity-30 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
            </div>

            <div className="relative z-10 h-full flex p-6">
              {/* Text Side */}
              <div className="w-1/2 flex flex-col justify-center">
                <h3 className="text-3xl font-black text-[#7bff00]  leading-none tracking-tighter uppercase">
                  {category.title}
                </h3>
                <p className="text-3xl font-black text-white  leading-none tracking-tighter uppercase">
                  {category.subtitle}
                </p>
              </div>

              {/* Asset Side */}
              <div className="w-1/2 relative h-full">
                <img
                  src={category.image}
                  alt={category.title}
                  className={`absolute  max-w-none z-20 object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)] group-hover:scale-110 transition-transform duration-500 ${category.assetClass}`}
                />
              </div>
            </div>

            {/* Hover Green Border/Glow */}
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#7bff00]/50 rounded-xl transition-colors duration-300" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default GameCategories;
