import React, { useState } from 'react';
import { Layout } from '../components/Layout';
import { Sparkles, Star, TrendingUp, Filter, Zap } from 'lucide-react';
import TopSlots from '../components/TopSlots';

const CrashPage = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { id: 'all', name: 'All Slots', count: 1248 },
    { id: 'popular', name: 'Popular', count: 156 },
    { id: 'new', name: 'New', count: 42 },
    { id: 'high-rtp', name: 'High RTP', count: 89 },
    { id: 'jackpot', name: 'Jackpot', count: 23 },
    { id: 'megaways', name: 'Megaways', count: 67 },
  ];

  const slotGames = [
    {
      id: 1,
      name: 'Pool Star',
      provider: 'Pragmatic',
      image: 'https://images.unsplash.com/photo-1566563255308-753861417000?w=300',
      rtp: '96.5%',
      volatility: 'Medium',
      isNew: false,
      isPopular: true,
      isJackpot: false,
    },
    {
      id: 2,
      name: 'Gems Bonanza',
      provider: 'Pragmatic',
      image: 'https://images.unsplash.com/photo-1757581560364-fa82a3bd094e?w=300',
      rtp: '96.8%',
      volatility: 'High',
      isNew: false,
      isPopular: true,
      isJackpot: false,
    },
    {
      id: 3,
      name: 'Bang Bang',
      provider: 'TeDa',
      image: 'https://images.unsplash.com/photo-1643297854500-9ab373b39422?w=300',
      rtp: '95.2%',
      volatility: 'Low',
      isNew: true,
      isPopular: false,
      isJackpot: false,
    },
    {
      id: 4,
      name: 'Hot Coin',
      provider: 'Mancala',
      image: 'https://images.unsplash.com/photo-1768201493980-95066d0949a1?w=300',
      rtp: '96.1%',
      volatility: 'Medium',
      isNew: false,
      isPopular: false,
      isJackpot: true,
    },
    {
      id: 5,
      name: 'Cash Me',
      provider: 'Hacksaw',
      image: 'https://images.unsplash.com/photo-1566563255308-753861417000?w=300',
      rtp: '96.3%',
      volatility: 'High',
      isNew: true,
      isPopular: true,
      isJackpot: false,
    },
    {
      id: 6,
      name: 'Western Gold',
      provider: 'Pragmatic',
      image: 'https://images.unsplash.com/photo-1757581560364-fa82a3bd094e?w=300',
      rtp: '96.7%',
      volatility: 'Medium',
      isNew: false,
      isPopular: true,
      isJackpot: false,
    },
    {
      id: 7,
      name: 'Cocorico',
      provider: 'Vimplay',
      image: 'https://images.unsplash.com/photo-1643297854500-9ab373b39422?w=300',
      rtp: '95.9%',
      volatility: 'Low',
      isNew: false,
      isPopular: false,
      isJackpot: false,
    },
    {
      id: 8,
      name: 'Book of Zombies',
      provider: 'Galaxsys',
      image: 'https://images.unsplash.com/photo-1768201493980-95066d0949a1?w=300',
      rtp: '96.4%',
      volatility: 'High',
      isNew: false,
      isPopular: true,
      isJackpot: false,
    },
    {
      id: 9,
      name: 'Coin Odyssey',
      provider: 'Zugi',
      image: 'https://images.unsplash.com/photo-1566563255308-753861417000?w=300',
      rtp: '96.0%',
      volatility: 'Medium',
      isNew: true,
      isPopular: false,
      isJackpot: false,
    },
    {
      id: 10,
      name: 'Lucky Cash',
      provider: 'Holi',
      image: 'https://images.unsplash.com/photo-1757581560364-fa82a3bd094e?w=300',
      rtp: '95.8%',
      volatility: 'Low',
      isNew: false,
      isPopular: false,
      isJackpot: true,
    },
    {
      id: 11,
      name: 'Joker Madness',
      provider: 'Pragmatic',
      image: 'https://images.unsplash.com/photo-1643297854500-9ab373b39422?w=300',
      rtp: '96.5%',
      volatility: 'High',
      isNew: false,
      isPopular: true,
      isJackpot: false,
    },
    {
      id: 12,
      name: 'Maya Treasures',
      provider: 'TeDa',
      image: 'https://images.unsplash.com/photo-1768201493980-95066d0949a1?w=300',
      rtp: '96.2%',
      volatility: 'Medium',
      isNew: true,
      isPopular: true,
      isJackpot: false,
    },
  ];

  const getFilteredGames = () => {
    switch (activeFilter) {
      case 'popular':
        return slotGames.filter(game => game.isPopular);
      case 'new':
        return slotGames.filter(game => game.isNew);
      case 'high-rtp':
        return slotGames.filter(game => parseFloat(game.rtp) >= 96.5);
      case 'jackpot':
        return slotGames.filter(game => game.isJackpot);
      default:
        return slotGames;
    }
  };

  const filteredGames = getFilteredGames();

  return (
    <Layout>
      <main className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter">
              <span className="text-[#7bff00]">Slot</span> Games
            </h1>
            <p className="text-gray-400 mt-2">Spin and win big with our slot collection</p>
          </div>
        </div>

        {/* Filter Tabs */}
        <section className="bg-[#1B1C25] rounded-2xl p-4 md:p-6 border border-white/5">
          <h2 className="text-xl font-bold text-white uppercase tracking-tight mb-4">
            Filter Games
          </h2>
          <div className="flex flex-wrap gap-3">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-6 py-3 rounded-xl font-bold text-sm uppercase tracking-tight transition-all duration-300 ${
                  activeFilter === filter.id
                    ? 'bg-[#7bff00] text-black shadow-[0_0_15px_rgba(123,255,0,0.3)]'
                    : 'bg-[#15171e] text-white border border-white/5 hover:border-[#7bff00]/50'
                }`}
              >
                {filter.name}
                <span className="ml-2 text-xs">({filter.count})</span>
              </button>
            ))}
          </div>
        </section>

        {/* Top Slots Section */}
        <TopSlots />

        {/* All Games Grid */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-white uppercase tracking-tight">
              {activeFilter === 'all' ? 'All Slots' : filters.find(f => f.id === activeFilter)?.name}
            </h2>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#15171e] border border-white/5 text-gray-400 hover:text-white hover:border-[#7bff00]/50 transition-all">
              <Filter className="w-4 h-4" />
              <span className="text-sm font-semibold">More Filters</span>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {filteredGames.map((game) => (
              <div
                key={game.id}
                className="group cursor-pointer relative"
              >
                <div className="relative overflow-hidden rounded-2xl aspect-[3/4] bg-[#15171e] transition-all duration-300 border border-white/5 group-hover:border-[#7bff00]/50 group-hover:shadow-[0_0_20px_rgba(123,255,0,0.3)]">
                  <div className="absolute inset-0 z-0">
                    <img
                      src={game.image}
                      alt={game.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  </div>

                  {/* Badges */}
                  <div className="absolute top-2 left-2 z-20 flex flex-col gap-1">
                    {game.isNew && (
                      <span className="bg-[#7bff00] text-black text-[9px] font-black px-1.5 py-0.5 rounded uppercase">
                        NEW
                      </span>
                    )}
                    {game.isJackpot && (
                      <span className="bg-yellow-500 text-black text-[9px] font-black px-1.5 py-0.5 rounded uppercase">
                        JACKPOT
                      </span>
                    )}
                  </div>

                  {/* RTP Badge */}
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity z-20">
                    <span className="bg-black/60 backdrop-blur-md text-[#7bff00] text-[10px] font-bold px-1.5 py-0.5 rounded">
                      {game.rtp}
                    </span>
                  </div>

                  {/* Game Info */}
                  <div className="absolute inset-x-0 bottom-0 p-3 z-10 flex flex-col items-center text-center">
                    <h3 className="text-white text-sm md:text-base font-black uppercase leading-tight tracking-tighter drop-shadow-md group-hover:text-[#7bff00] transition-colors">
                      {game.name}
                    </h3>
                    <p className="text-[11px] font-bold text-white/60 tracking-widest mt-0.5">
                      {game.provider}
                    </p>
                    <p className="text-[10px] text-gray-500 mt-1">
                      {game.volatility} Volatility
                    </p>
                  </div>

                  {/* Play Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300 z-20">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#7bff00] rounded-full flex items-center justify-center shadow-lg transform scale-75 group-hover:scale-100 transition-transform duration-300">
                      <div className="w-0 h-0 border-t-[6px] sm:border-t-[8px] border-t-transparent border-l-[10px] sm:border-l-[12px] border-l-black border-b-[6px] sm:border-b-[8px] border-b-transparent ml-1" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Stats Section */}
        <section className="bg-[#1B1C25] rounded-2xl p-4 md:p-6 border border-white/5">
          <h2 className="text-xl font-bold text-white uppercase tracking-tight mb-4">
            Slot Stats
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-[#15171e] rounded-xl p-4 border border-white/5">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-5 h-5 text-[#7bff00]" />
                <span className="text-gray-400 text-sm">Total Slots</span>
              </div>
              <div className="text-2xl font-black text-white">1,248</div>
            </div>
            <div className="bg-[#15171e] rounded-xl p-4 border border-white/5">
              <div className="flex items-center gap-2 mb-2">
                <Star className="w-5 h-5 text-[#7bff00]" />
                <span className="text-gray-400 text-sm">Providers</span>
              </div>
              <div className="text-2xl font-black text-white">45+</div>
            </div>
            <div className="bg-[#15171e] rounded-xl p-4 border border-white/5">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-[#7bff00]" />
                <span className="text-gray-400 text-sm">Avg RTP</span>
              </div>
              <div className="text-2xl font-black text-white">96.2%</div>
            </div>
            <div className="bg-[#15171e] rounded-xl p-4 border border-white/5">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-5 h-5 text-[#7bff00]" />
                <span className="text-gray-400 text-sm">Jackpot Games</span>
              </div>
              <div className="text-2xl font-black text-white">23</div>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
};

export default CrashPage;
