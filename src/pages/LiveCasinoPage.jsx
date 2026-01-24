import React, { useState } from 'react';
import { Layout } from '../components/Layout';
import { Video, Users, Clock, TrendingUp, Radio } from 'lucide-react';
import TopLive from '../components/TopLive';

const LiveCasinoPage = () => {
  const [activeTab, setActiveTab] = useState('all');

  const providers = [
    { id: 'all', name: 'All Providers', count: 156 },
    { id: 'evolution', name: 'Evolution', count: 45 },
    { id: 'ezugi', name: 'Ezugi', count: 32 },
    { id: 'pragmatic', name: 'Pragmatic Play', count: 28 },
    { id: 'vivo', name: 'Vivo Gaming', count: 25 },
    { id: 'netent', name: 'NetEnt', count: 26 },
  ];

  const liveGames = [
    {
      id: 1,
      name: 'Sakura Roulette',
      provider: 'Ezugi',
      image: 'https://images.unsplash.com/photo-1592602944193-0848995f4b5a?w=300',
      players: 1247,
      dealer: 'Maria',
      language: 'English',
      minBet: '€1',
      maxBet: '€5,000',
    },
    {
      id: 2,
      name: 'Arabic Roulette',
      provider: 'Evolution',
      image: 'https://images.unsplash.com/photo-1625888791210-40ea41c1d0f3?w=300',
      players: 892,
      dealer: 'Ahmed',
      language: 'Arabic',
      minBet: '€0.50',
      maxBet: '€10,000',
    },
    {
      id: 3,
      name: 'Royal Roulette',
      provider: 'Pragmatic',
      image: 'https://images.unsplash.com/photo-1766711081731-3f1d0de7fd98?w=300',
      players: 654,
      dealer: 'Sophia',
      language: 'English',
      minBet: '€1',
      maxBet: '€2,500',
    },
    {
      id: 4,
      name: 'Techno Auto',
      provider: 'Vivo',
      image: 'https://images.unsplash.com/photo-1759701547315-cc8b7f2100f3?w=300',
      players: 523,
      dealer: 'Auto',
      language: 'Multi',
      minBet: '€0.10',
      maxBet: '€1,000',
    },
    {
      id: 5,
      name: 'Replay Roulette',
      provider: 'Evolution',
      image: 'https://images.unsplash.com/photo-1592602944193-0848995f4b5a?w=300',
      players: 1105,
      dealer: 'Emma',
      language: 'English',
      minBet: '€1',
      maxBet: '€5,000',
    },
    {
      id: 6,
      name: 'Blackjack Pro',
      provider: 'Ezugi',
      image: 'https://images.unsplash.com/photo-1625888791210-40ea41c1d0f3?w=300',
      players: 432,
      dealer: 'James',
      language: 'English',
      minBet: '€5',
      maxBet: '€2,000',
    },
    {
      id: 7,
      name: 'Monaco Roulette',
      provider: 'Pragmatic',
      image: 'https://images.unsplash.com/photo-1766711081731-3f1d0de7fd98?w=300',
      players: 789,
      dealer: 'Isabella',
      language: 'French',
      minBet: '€1',
      maxBet: '€3,000',
    },
    {
      id: 8,
      name: 'Russian Baccarat',
      provider: 'Ezugi',
      image: 'https://images.unsplash.com/photo-1759701547315-cc8b7f2100f3?w=300',
      players: 621,
      dealer: 'Anna',
      language: 'Russian',
      minBet: '€2',
      maxBet: '€4,000',
    },
  ];

  return (
    <Layout>
      <main className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter">
              <span className="text-[#7bff00]">Live</span> Casino
            </h1>
            <p className="text-gray-400 mt-2">Real dealers, real-time action</p>
          </div>
        </div>

        {/* Provider Tabs */}
        <section className="bg-[#1B1C25] rounded-2xl p-4 md:p-6 border border-white/5">
          <h2 className="text-xl font-bold text-white uppercase tracking-tight mb-4">
            Providers
          </h2>
          <div className="flex flex-wrap gap-3">
            {providers.map((provider) => (
              <button
                key={provider.id}
                onClick={() => setActiveTab(provider.id)}
                className={`px-6 py-3 rounded-xl font-bold text-sm uppercase tracking-tight transition-all duration-300 ${
                  activeTab === provider.id
                    ? 'bg-[#7bff00] text-black shadow-[0_0_15px_rgba(123,255,0,0.3)]'
                    : 'bg-[#15171e] text-white border border-white/5 hover:border-[#7bff00]/50'
                }`}
              >
                {provider.name}
                <span className="ml-2 text-xs">({provider.count})</span>
              </button>
            ))}
          </div>
        </section>

        {/* Featured Live Games */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-white uppercase tracking-tight">
              Featured Live Games
            </h2>
            <button className="px-4 py-2 rounded-lg bg-[#15171e] border border-white/5 text-gray-400 hover:text-white hover:border-[#7bff00]/50 transition-all text-sm font-semibold">
              VIEW ALL
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {liveGames.map((game) => (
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
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                  </div>

                  {/* LIVE Badge */}
                  <div className="absolute top-3 left-3 z-20">
                    <div className="flex items-center gap-1 bg-red-600/90 backdrop-blur-sm px-2 py-0.5 rounded shadow-lg">
                      <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
                      <span className="text-[9px] font-black text-white tracking-widest">
                        LIVE
                      </span>
                    </div>
                  </div>

                  {/* Players Count */}
                  <div className="absolute top-3 right-3 z-20">
                    <div className="flex items-center gap-1 bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded">
                      <Users className="w-3 h-3" />
                      {game.players}
                    </div>
                  </div>

                  {/* Game Info */}
                  <div className="absolute inset-x-0 bottom-0 p-3 z-10 flex flex-col items-center text-center">
                    <h3 className="text-white text-sm md:text-base font-black uppercase leading-tight tracking-tighter drop-shadow-md group-hover:text-[#7bff00] transition-colors">
                      {game.name}
                    </h3>
                    <p className="text-[11px] font-bold text-white/60 tracking-widest mt-0.5">
                      {game.provider}
                    </p>
                    <div className="mt-1 flex items-center gap-2 text-[10px] text-gray-400">
                      <span>👤 {game.dealer}</span>
                      <span>•</span>
                      <span>{game.language}</span>
                    </div>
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

        {/* Top Live Section */}
        <TopLive />

        {/* Stats Section */}
        <section className="bg-[#1B1C25] rounded-2xl p-4 md:p-6 border border-white/5">
          <h2 className="text-xl font-bold text-white uppercase tracking-tight mb-4">
            Live Casino Stats
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-[#15171e] rounded-xl p-4 border border-white/5">
              <div className="flex items-center gap-2 mb-2">
                <Video className="w-5 h-5 text-[#7bff00]" />
                <span className="text-gray-400 text-sm">Live Tables</span>
              </div>
              <div className="text-2xl font-black text-white">156</div>
            </div>
            <div className="bg-[#15171e] rounded-xl p-4 border border-white/5">
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-5 h-5 text-[#7bff00]" />
                <span className="text-gray-400 text-sm">Active Players</span>
              </div>
              <div className="text-2xl font-black text-white">8,234</div>
            </div>
            <div className="bg-[#15171e] rounded-xl p-4 border border-white/5">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-5 h-5 text-[#7bff00]" />
                <span className="text-gray-400 text-sm">24/7 Available</span>
              </div>
              <div className="text-2xl font-black text-[#7bff00]">YES</div>
            </div>
            <div className="bg-[#15171e] rounded-xl p-4 border border-white/5">
              <div className="flex items-center gap-2 mb-2">
                <Radio className="w-5 h-5 text-[#7bff00]" />
                <span className="text-gray-400 text-sm">Languages</span>
              </div>
              <div className="text-2xl font-black text-white">12+</div>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
};

export default LiveCasinoPage;
