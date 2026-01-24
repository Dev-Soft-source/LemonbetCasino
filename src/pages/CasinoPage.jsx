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
        <div className="bg-[#1B1C25] mt-4 rounded-2xl border border-white/5">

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
         
        </div>




      </main>
    </Layout>
  );
};

export default CasinoPage;
