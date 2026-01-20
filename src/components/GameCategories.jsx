import React from "react";

const categories = [
  {
    title: "Sport",
    subtitle: "Betting",
    image:
      "https://res.cloudinary.com/dlqirm28c/image/upload/v1768840446/football-balls-object-sport-ball-design-football-element-concept-3d-illustration-abstract-football-technology-smartphone-mobile-screen-green-grass-field-online-sport-live-casino-sport-business-photo-r_erc3yj.png",
    assetClass: "right-[-10%] bottom-[-10%] w-[140%] sm:w-[180%]",
  },
  {
    title: "Live",
    subtitle: "Casino",
    image:
      "https://res.cloudinary.com/dlqirm28c/image/upload/a_hflip/v1768840990/depositphotos_286654732-stock-photo-gambling-theme-roulette-wheel-poker-removebg-preview_sokhgx.png",
    assetClass: "right-[-5%] top-[0%] w-[100%] sm:w-[120%] rotate-12",
  },
  {
    title: "Slot",
    subtitle: "Games",
    image:
      "https://res.cloudinary.com/dlqirm28c/image/upload/v1768840894/casino-gambling-concept-slot-machine-chips-and-dices-with-neon-lights-3d-illustration-removebg-preview_nqgdht.png",
    assetClass: "right-[-20%] bottom-[0%] w-[120%] sm:w-[150%] ",
  },
  {
    title: "Fast",
    subtitle: "Games",
    image:
      "https://res.cloudinary.com/dlqirm28c/image/upload/a_hflip/v1768841174/Rocket-Casino-Game-removebg-preview_rzd7z6.png",
    assetClass: "right-[-10%] bottom-[-5%] w-[120%] sm:w-[150%] rotate-[0deg]",
  },
];

const GameCategories = () => {
  return (
    <section
      data-testid="game-categories"
      className="py-4 lg:py-8 px-2 lg:px-0"
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 lg:gap-1">
        {categories.map((category, index) => (
          <div
            key={index}
            data-testid={`category-${category.title.toLowerCase()}`}
            
            className={`${index > 1 ? "hidden lg:block" : "block"} 
              relative group cursor-pointer rounded-xl overflow-hidden h-36 lg:h-44 
              bg-[#1B1C25] border border-white/5 transition-all duration-300 hover:border-[#7bff00]/30`}
          >
            {/* Background Effects */}
            <div className="absolute inset-0 z-0 overflow-hidden">
              <div className="absolute bottom-[-20%] right-[-10%] w-32 lg:w-40 h-32 lg:h-40 bg-[#7bff00] opacity-10 lg:opacity-20 blur-[50px] lg:blur-[60px]" />
              <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
            </div>

            <div className="relative z-10 h-full flex p-4 lg:p-6">
              <div className="w-1/2 flex flex-col justify-center">
                <h3 className="text-2xl lg:text-4xl font-black text-[#7bff00] leading-none tracking-tighter uppercase">
                  {category.title}
                </h3>
                <p className="text-2xl lg:text-4xl font-black text-white leading-none tracking-tighter uppercase">
                  {category.subtitle}
                </p>
              </div>

              <div className="w-1/2 relative h-full">
                <img
                  src={category.image}
                  alt={category.title}
                  className={`absolute max-w-none z-20 object-contain drop-shadow-2xl transition-transform duration-500 group-hover:scale-105 ${category.assetClass}`}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default GameCategories;
