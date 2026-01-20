import React from "react";


const liveGames = [
  {
    name: "Sakura Roulette",
    provider: "Ezugi",
    image: "https://images.unsplash.com/photo-1592602944193-0848995f4b5a?w=300",
    live: true,
  },
  {
    name: "Arabic Roulette",
    provider: "Evolution",
    image: "https://images.unsplash.com/photo-1625888791210-40ea41c1d0f3?w=300",
    live: true,
  },
  {
    name: "Royal Roulette",
    provider: "Pragmatic",
    image: "https://images.unsplash.com/photo-1766711081731-3f1d0de7fd98?w=300",
    live: true,
  },
  {
    name: "Techno Auto",
    provider: "Vivo",
    image: "https://images.unsplash.com/photo-1759701547315-cc8b7f2100f3?w=300",
    live: true,
  },
  {
    name: "Replay Roulette",
    provider: "Evolution",
    image: "https://images.unsplash.com/photo-1592602944193-0848995f4b5a?w=300",
    live: true,
  },
  {
    name: "Blackjack Pro",
    provider: "Ezugi",
    image: "https://images.unsplash.com/photo-1625888791210-40ea41c1d0f3?w=300",
    live: true,
  },
  {
    name: "Monaco Roulette",
    provider: "Pragmatic",
    image: "https://images.unsplash.com/photo-1766711081731-3f1d0de7fd98?w=300",
    live: true,
  },
  {
    name: "Live Casino",
    provider: "Evolution",
    image: "https://images.unsplash.com/photo-1759701547315-cc8b7f2100f3?w=300",
    live: true,
  },
  {
    name: "Russian Baccarat",
    provider: "Ezugi",
    image: "https://images.unsplash.com/photo-1592602944193-0848995f4b5a?w=300",
    live: true,
  },
  {
    name: "Cricket Live",
    provider: "Vivo",
    image: "https://images.unsplash.com/photo-1625888791210-40ea41c1d0f3?w=300",
    live: true,
  },
  {
    name: "Sic Bo Live",
    provider: "Pragmatic",
    image: "https://images.unsplash.com/photo-1766711081731-3f1d0de7fd98?w=300",
    live: true,
  },
  {
    name: "Gold Roulette",
    provider: "Evolution",
    image: "https://images.unsplash.com/photo-1759701547315-cc8b7f2100f3?w=300",
    live: true,
  },
];
const TopLive = () => {
  return (
    <section
      data-testid="top-live-section"
      className="px-12 pt-4 pb-12 bg-[#1B1C25] rounded-b-2xl"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white uppercase tracking-tight">
          Top Live
        </h2>
        <button
          data-testid="top-live-show-all"
          className="text-sm text-gray-400 border border-gray-400 px-4 py-2 rounded-md hover:bg-gray-800 font-semibold  bg-[#1a1c1e] "
        >
          SHOW ALL
        </button>
      </div>

      <div
        className="flex flex-row gap-4 overflow-x-auto pb-6 pt-2 
        scrollbar-thin scrollbar-track-transparent scrollbar-thumb-[#7bff00]
        [&::-webkit-scrollbar]:h-2
        [&::-webkit-scrollbar-track]:bg-white/5
        [&::-webkit-scrollbar-track]:rounded-full
        [&::-webkit-scrollbar-thumb]:bg-[#7bff00]
        [&::-webkit-scrollbar-thumb]:rounded-full
        "
      >
        {liveGames.map((game, index) => (
          <div
            key={index}
            data-testid={`live-game-${index}`}
            className="group cursor-pointer relative min-w-[180px] flex-shrink-0"
          >
            {/* ... rest of your Game Card Container logic remains exactly the same ... */}
            <div className="relative overflow-hidden rounded-2xl aspect-[3/4] bg-[#1a1c1e] transition-all duration-300 border border-white/5 group-hover:border-[#7bff00]/50 group-hover:shadow-[0_0_20px_rgba(123,255,0,0.2)]">
              {/* Background Art / Image */}
              <div className="absolute inset-0 z-0">
                <img
                  src={game.image}
                  alt={game.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              </div>

              {/* Title Overlay */}
              <div className="absolute inset-x-0 top-6 px-4 z-10 flex flex-col items-center text-center">
                <h3 className="text-white text-lg font-black uppercase leading-none tracking-tighter drop-shadow-lg group-hover:text-[#7bff00] transition-colors">
                  {game.name.split(" ")[0]}
                  <br />
                  <span
                    className={
                      game.name.includes("Roulette")
                        ? "text-[#7bff00]"
                        : "text-white"
                    }
                  >
                    {game.name.split(" ").slice(1).join(" ")}
                  </span>
                </h3>
              </div>

              {/* Provider Logo */}
              <div className="absolute inset-x-0 bottom-4 z-10 flex justify-center opacity-80 group-hover:opacity-100 transition-opacity">
                <div className="flex flex-col items-center gap-0.5">
                  <span className="text-white text-[13px] font-black  tracking-tighter">
                    {game.provider}
                  </span>
                  <div className="h-[2px] w-8 bg-[#7bff00] rounded-full"></div>
                </div>
              </div>

              {/* LIVE Badge */}
              {game.live && (
                <div className="absolute top-3 left-3 z-20">
                  <div className="flex items-center gap-1 bg-red-600/90 backdrop-blur-sm px-2 py-0.5 rounded shadow-lg">
                    <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
                    <span className="text-[9px] font-black text-white tracking-widest">
                      LIVE
                    </span>
                  </div>
                </div>
              )}

              {/* Play Hover Overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300 z-20">
                <div className="w-12 h-12 bg-[#7bff00] rounded-full flex items-center justify-center shadow-lg transform scale-75 group-hover:scale-100 transition-transform duration-300">
                  <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[12px] border-l-black border-b-[8px] border-b-transparent ml-1" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TopLive;
