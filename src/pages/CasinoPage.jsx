import React, { useState } from 'react';
import { Layout } from '../components/Layout';
import { Dice6, Trophy, Sparkles, Filter, Users } from 'lucide-react';
import SearchGame from '../components/SearchGame';

const CasinoPage = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedGameType, setSelectedGameType] = useState('all');
  const [selectedProvider, setSelectedProvider] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', name: 'All Games', icon: '🎰' },
    { id: 'roulette', name: 'Roulette', icon: '🎡' },
    { id: 'blackjack', name: 'Blackjack', icon: '🃏' },
    { id: 'poker', name: 'Poker', icon: '♠️' },
    { id: 'baccarat', name: 'Baccarat', icon: '🎴' },
    { id: 'dice', name: 'Dice', icon: '🎲' },
  ];

  const casinoGames = [
    {
      id: 1,
      name: 'European Roulette',
      provider: 'Evolution',
      category: 'roulette',
      image: 'https://images.unsplash.com/photo-1592602944193-0848995f4b5a?w=300',
      rtp: '97.3%',
      players: 1247,
    },
    {
      id: 2,
      name: 'Blackjack Classic',
      provider: 'Ezugi',
      category: 'blackjack',
      image: 'https://images.unsplash.com/photo-1625888791210-40ea41c1d0f3?w=300',
      rtp: '99.2%',
      players: 892,
    },
    {
      id: 3,
      name: 'Texas Hold\'em',
      provider: 'Pragmatic',
      category: 'poker',
      image: 'https://images.unsplash.com/photo-1766711081731-3f1d0de7fd98?w=300',
      rtp: '98.5%',
      players: 654,
    },
    {
      id: 4,
      name: 'Baccarat Pro',
      provider: 'Evolution',
      category: 'baccarat',
      image: 'https://images.unsplash.com/photo-1759701547315-cc8b7f2100f3?w=300',
      rtp: '98.9%',
      players: 523,
    },
    {
      id: 5,
      name: 'American Roulette',
      provider: 'Pragmatic',
      category: 'roulette',
      image: 'https://images.unsplash.com/photo-1592602944193-0848995f4b5a?w=300',
      rtp: '97.1%',
      players: 1105,
    },
    {
      id: 6,
      name: 'Dice Master',
      provider: 'Ezugi',
      category: 'dice',
      image: 'https://images.unsplash.com/photo-1625888791210-40ea41c1d0f3?w=300',
      rtp: '96.8%',
      players: 432,
    },
    {
      id: 7,
      name: 'Poker Stars',
      provider: 'Evolution',
      category: 'poker',
      image: 'https://images.unsplash.com/photo-1766711081731-3f1d0de7fd98?w=300',
      rtp: '97.9%',
      players: 789,
    },
    {
      id: 8,
      name: 'Lucky Baccarat',
      provider: 'Pragmatic',
      category: 'baccarat',
      image: 'https://images.unsplash.com/photo-1759701547315-cc8b7f2100f3?w=300',
      rtp: '98.7%',
      players: 621,
    },
  ];

  const filteredGames = casinoGames.filter(game => {
    const matchesCategory = activeCategory === 'all' || game.category === activeCategory;
    const matchesSearch = searchQuery === '' ||
      game.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      game.provider.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <Layout>
      <main className="space-y-6">
        
        
        <div className="bg-[#1B1C25] rounded-2xl border border-white/5">

          <SearchGame
            title="Tragamonedas"
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedGameType={selectedGameType}
            setSelectedGameType={setSelectedGameType}
            selectedProvider={selectedProvider}
            setSelectedProvider={setSelectedProvider}
            setActiveCategory={setActiveCategory}
          />
          {/* Games Grid */}
          <div className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-white uppercase tracking-tight">
                {activeCategory === 'all' ? 'All Games' : categories.find(c => c.id === activeCategory)?.name}
              </h2>
              <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#15171e] border border-white/5 text-gray-400 hover:text-white hover:border-[#7bff00]/50 transition-all">
                <Filter className="w-4 h-4" />
                <span className="text-sm font-semibold">Filter</span>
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
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                    </div>

                    {/* RTP Badge */}
                    <div className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity z-20">
                      <span className="bg-black/60 backdrop-blur-md text-[#7bff00] text-[10px] font-bold px-1.5 py-0.5 rounded">
                        RTP {game.rtp}
                      </span>
                    </div>

                    {/* Players Count */}
                    <div className="absolute top-2 right-2 z-20">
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
          </div>
        </div>




      </main>
    </Layout>
  );
};

export default CasinoPage;
