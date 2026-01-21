import React from "react";
import GameCard from "./GameCard";
const slotGames = [
  {
    name: "Pool Star",
    provider: "Pragmatic",
    image: "https://images.unsplash.com/photo-1566563255308-753861417000?w=300",
    rtp: "96.5%",
  },
  {
    name: "Gems Bonanza",
    provider: "Pragmatic",
    image: "https://images.unsplash.com/photo-1757581560364-fa82a3bd094e?w=300",
    rtp: "96.8%",
  },
  {
    name: "Bang Bang",
    provider: "TeDa",
    image: "https://images.unsplash.com/photo-1643297854500-9ab373b39422?w=300",
    rtp: "95.2%",
  },
  {
    name: "Hot Coin",
    provider: "Mancala",
    image: "https://images.unsplash.com/photo-1768201493980-95066d0949a1?w=300",
    rtp: "96.1%",
  },
  {
    name: "Cash Me",
    provider: "Hacksaw",
    image: "https://images.unsplash.com/photo-1566563255308-753861417000?w=300",
    rtp: "96.3%",
  },
  {
    name: "Western Gold",
    provider: "Pragmatic",
    image: "https://images.unsplash.com/photo-1757581560364-fa82a3bd094e?w=300",
    rtp: "96.7%",
  },
  {
    name: "Cocorico",
    provider: "Vimplay",
    image: "https://images.unsplash.com/photo-1643297854500-9ab373b39422?w=300",
    rtp: "95.9%",
  },
  {
    name: "Book of Zombies",
    provider: "Galaxsys",
    image: "https://images.unsplash.com/photo-1768201493980-95066d0949a1?w=300",
    rtp: "96.4%",
  },
  {
    name: "Coin Odyssey",
    provider: "Zugi",
    image: "https://images.unsplash.com/photo-1566563255308-753861417000?w=300",
    rtp: "96.0%",
  },
  {
    name: "Lucky Cash",
    provider: "Holi",
    image: "https://images.unsplash.com/photo-1757581560364-fa82a3bd094e?w=300",
    rtp: "95.8%",
  },
  {
    name: "Joker Madness",
    provider: "Pragmatic",
    image: "https://images.unsplash.com/photo-1643297854500-9ab373b39422?w=300",
    rtp: "96.5%",
  },
  {
    name: "Maya Treasures",
    provider: "TeDa",
    image: "https://images.unsplash.com/photo-1768201493980-95066d0949a1?w=300",
    rtp: "96.2%",
  },
];

const TopSlots = () => {
  return (
    <section
      data-testid="top-slots-section"
      className="px-12 py-4  bg-[#1B1C25] "
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white uppercase tracking-tight">
          Top Slots
        </h2>
        <button
          data-testid="top-live-show-all"
          className="text-sm text-white border border-gray-700 px-4 py-2 rounded-xl hover:bg-gray-900 font-extrabold  bg-[#1B1C25] "
        >
          SHOW ALL
        </button>
      </div>

      <div
        className="flex flex-row gap-4 overflow-x-auto pb-6 hide-scrollbar pt-2
        [-ms-overflow-style:none] [scrollbar-width:none] 
        [&::-webkit-scrollbar]:hidden"
      >
        {slotGames.map((game, index) => (
          <div
            key={index}
            className="group cursor-pointer relative min-w-[180px] flex-shrink-0"
          >
            <div className="relative overflow-hidden rounded-2xl aspect-[3/4] bg-[#1a1c1e] transition-all duration-300 border border-white/5 ">
              <GameCard key={index} {...game} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TopSlots;