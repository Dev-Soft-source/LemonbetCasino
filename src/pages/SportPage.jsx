import React, { useState } from 'react';
import { Layout } from '../components/Layout';
import { Trophy, Clock, Users, TrendingUp, Calendar } from 'lucide-react';

const SportPage = () => {
  const [activeTab, setActiveTab] = useState('live');

  const sports = [
    { id: 'football', name: 'Football', icon: '⚽', matches: 124 },
    { id: 'basketball', name: 'Basketball', icon: '🏀', matches: 45 },
    { id: 'tennis', name: 'Tennis', icon: '🎾', matches: 32 },
    { id: 'hockey', name: 'Hockey', icon: '🏒', matches: 18 },
    { id: 'volleyball', name: 'Volleyball', icon: '🏐', matches: 28 },
    { id: 'baseball', name: 'Baseball', icon: '⚾', matches: 15 },
  ];

  const liveMatches = [
    {
      id: 1,
      sport: 'Football',
      league: 'Premier League',
      team1: 'Manchester United',
      team2: 'Liverpool',
      score: '2 - 1',
      time: '75\'',
      odds: { team1: 2.45, draw: 3.20, team2: 2.80 },
    },
    {
      id: 2,
      sport: 'Basketball',
      league: 'NBA',
      team1: 'Lakers',
      team2: 'Warriors',
      score: '98 - 95',
      time: 'Q4 8:32',
      odds: { team1: 1.85, team2: 1.95 },
    },
    {
      id: 3,
      sport: 'Tennis',
      league: 'ATP Masters',
      team1: 'Djokovic',
      team2: 'Nadal',
      score: '6-4, 3-2',
      time: 'Live',
      odds: { team1: 1.75, team2: 2.10 },
    },
  ];

  const upcomingMatches = [
    {
      id: 4,
      sport: 'Football',
      league: 'Champions League',
      team1: 'Real Madrid',
      team2: 'Barcelona',
      date: 'Today',
      time: '20:00',
      odds: { team1: 2.10, draw: 3.40, team2: 3.20 },
    },
    {
      id: 5,
      sport: 'Football',
      league: 'Serie A',
      team1: 'AC Milan',
      team2: 'Inter Milan',
      date: 'Today',
      time: '22:30',
      odds: { team1: 2.50, draw: 3.10, team2: 2.70 },
    },
    {
      id: 6,
      sport: 'Basketball',
      league: 'NBA',
      team1: 'Celtics',
      team2: 'Heat',
      date: 'Tomorrow',
      time: '01:00',
      odds: { team1: 1.90, team2: 1.90 },
    },
  ];

  return (
    <Layout>
      <main className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter">
              Sport <span className="text-[#7bff00]">Betting</span>
            </h1>
            <p className="text-gray-400 mt-2">Live matches and betting opportunities</p>
          </div>
        </div>

        {/* Sports Categories */}
        <section className="bg-[#1B1C25] rounded-2xl p-4 md:p-6 border border-white/5">
          <h2 className="text-xl font-bold text-white uppercase tracking-tight mb-4">
            Popular Sports
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {sports.map((sport) => (
              <div
                key={sport.id}
                className="group cursor-pointer bg-[#15171e] rounded-xl p-4 border border-white/5 hover:border-[#7bff00]/50 transition-all duration-300 hover:shadow-[0_0_15px_rgba(123,255,0,0.2)]"
              >
                <div className="text-4xl mb-2 text-center">{sport.icon}</div>
                <h3 className="text-sm font-bold text-white text-center uppercase tracking-tight">
                  {sport.name}
                </h3>
                <p className="text-xs text-gray-400 text-center mt-1">
                  {sport.matches} matches
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Tabs */}
        <div className="flex gap-2 border-b border-white/10">
          <button
            onClick={() => setActiveTab('live')}
            className={`px-6 py-3 font-bold text-sm uppercase tracking-tight transition-all ${
              activeTab === 'live'
                ? 'text-[#7bff00] border-b-2 border-[#7bff00]'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Clock className="inline-block w-4 h-4 mr-2" />
            Live Matches
          </button>
          <button
            onClick={() => setActiveTab('upcoming')}
            className={`px-6 py-3 font-bold text-sm uppercase tracking-tight transition-all ${
              activeTab === 'upcoming'
                ? 'text-[#7bff00] border-b-2 border-[#7bff00]'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Calendar className="inline-block w-4 h-4 mr-2" />
            Upcoming
          </button>
        </div>

        {/* Live Matches */}
        {activeTab === 'live' && (
          <section className="space-y-4">
            {liveMatches.map((match) => (
              <div
                key={match.id}
                className="bg-[#1B1C25] rounded-2xl p-4 md:p-6 border border-white/5 hover:border-[#7bff00]/30 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                      LIVE
                    </span>
                    <span className="text-gray-400 text-sm font-semibold">
                      {match.league}
                    </span>
                  </div>
                  <span className="text-[#7bff00] text-sm font-bold">{match.time}</span>
                </div>

                <div className="grid grid-cols-3 gap-4 items-center mb-4">
                  <div className="text-right">
                    <h3 className="text-white font-bold text-sm md:text-base">
                      {match.team1}
                    </h3>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl md:text-3xl font-black text-[#7bff00]">
                      {match.score}
                    </div>
                  </div>
                  <div className="text-left">
                    <h3 className="text-white font-bold text-sm md:text-base">
                      {match.team2}
                    </h3>
                  </div>
                </div>

                <div className="flex gap-2 justify-center">
                  {match.odds.team1 && (
                    <button className="bg-[#15171e] hover:bg-[#7bff00] hover:text-black text-white px-4 py-2 rounded-lg font-bold text-sm transition-all duration-300 border border-white/10 hover:border-[#7bff00]">
                      1 - {match.odds.team1}
                    </button>
                  )}
                  {match.odds.draw && (
                    <button className="bg-[#15171e] hover:bg-[#7bff00] hover:text-black text-white px-4 py-2 rounded-lg font-bold text-sm transition-all duration-300 border border-white/10 hover:border-[#7bff00]">
                      X - {match.odds.draw}
                    </button>
                  )}
                  {match.odds.team2 && (
                    <button className="bg-[#15171e] hover:bg-[#7bff00] hover:text-black text-white px-4 py-2 rounded-lg font-bold text-sm transition-all duration-300 border border-white/10 hover:border-[#7bff00]">
                      2 - {match.odds.team2}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Upcoming Matches */}
        {activeTab === 'upcoming' && (
          <section className="space-y-4">
            {upcomingMatches.map((match) => (
              <div
                key={match.id}
                className="bg-[#1B1C25] rounded-2xl p-4 md:p-6 border border-white/5 hover:border-[#7bff00]/30 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-gray-400 text-sm font-semibold">
                      {match.league}
                    </span>
                  </div>
                  <div className="text-right">
                    <div className="text-gray-400 text-xs">{match.date}</div>
                    <div className="text-[#7bff00] text-sm font-bold">{match.time}</div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 items-center mb-4">
                  <div className="text-right">
                    <h3 className="text-white font-bold text-sm md:text-base">
                      {match.team1}
                    </h3>
                  </div>
                  <div className="text-center text-gray-500 text-sm font-semibold">
                    VS
                  </div>
                  <div className="text-left">
                    <h3 className="text-white font-bold text-sm md:text-base">
                      {match.team2}
                    </h3>
                  </div>
                </div>

                <div className="flex gap-2 justify-center">
                  {match.odds.team1 && (
                    <button className="bg-[#15171e] hover:bg-[#7bff00] hover:text-black text-white px-4 py-2 rounded-lg font-bold text-sm transition-all duration-300 border border-white/10 hover:border-[#7bff00]">
                      1 - {match.odds.team1}
                    </button>
                  )}
                  {match.odds.draw && (
                    <button className="bg-[#15171e] hover:bg-[#7bff00] hover:text-black text-white px-4 py-2 rounded-lg font-bold text-sm transition-all duration-300 border border-white/10 hover:border-[#7bff00]">
                      X - {match.odds.draw}
                    </button>
                  )}
                  {match.odds.team2 && (
                    <button className="bg-[#15171e] hover:bg-[#7bff00] hover:text-black text-white px-4 py-2 rounded-lg font-bold text-sm transition-all duration-300 border border-white/10 hover:border-[#7bff00]">
                      2 - {match.odds.team2}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Quick Stats Section */}
        <section className="bg-[#1B1C25] rounded-2xl p-4 md:p-6 border border-white/5">
          <h2 className="text-xl font-bold text-white uppercase tracking-tight mb-4">
            Quick Stats
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-[#15171e] rounded-xl p-4 border border-white/5">
              <div className="flex items-center gap-2 mb-2">
                <Trophy className="w-5 h-5 text-[#7bff00]" />
                <span className="text-gray-400 text-sm">Active Leagues</span>
              </div>
              <div className="text-2xl font-black text-white">24</div>
            </div>
            <div className="bg-[#15171e] rounded-xl p-4 border border-white/5">
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-5 h-5 text-[#7bff00]" />
                <span className="text-gray-400 text-sm">Live Matches</span>
              </div>
              <div className="text-2xl font-black text-white">12</div>
            </div>
            <div className="bg-[#15171e] rounded-xl p-4 border border-white/5">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-[#7bff00]" />
                <span className="text-gray-400 text-sm">Total Odds</span>
              </div>
              <div className="text-2xl font-black text-white">1,234</div>
            </div>
            <div className="bg-[#15171e] rounded-xl p-4 border border-white/5">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-5 h-5 text-[#7bff00]" />
                <span className="text-gray-400 text-sm">Upcoming</span>
              </div>
              <div className="text-2xl font-black text-white">48</div>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
};

export default SportPage;
