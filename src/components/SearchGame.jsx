import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, Search, Filter } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SearchGame = ({
  title = 'Tragamonedas',
  searchQuery,
  setSearchQuery,
  selectedGameType,
  setSelectedGameType,
  selectedProvider,
  setSelectedProvider,
  setActiveCategory,
}) => {
  const [showGameTypes, setShowGameTypes] = useState(false);
  const [showProviders, setShowProviders] = useState(false);
  const [showMobileFilter, setShowMobileFilter] = useState(false);
  const [ripple, setRipple] = useState({ x: 0, y: 0, show: false });
  const navigate = useNavigate();
  const gameTypesRef = useRef(null);
  const providersRef = useRef(null);
  const mobileFilterRef = useRef(null);
  const searchButtonRef = useRef(null);

  const gameTypes = [
    { id: 'all', name: 'Todos los tipos', icon: '/assets/drop-icon2.png', icon1: '/assets/drop-icon1.png' },
    { id: 'slots', name: 'Slots', icon: null },
    { id: 'joker', name: 'Joker', icon: null },
    { id: 'dados', name: 'Dados', icon: null },
    { id: 'poker', name: 'Póker', icon: null },
    { id: 'baccarat', name: 'Bacará', icon: null },
    { id: 'ruleta', name: 'Ruleta', icon: null },
  ];

  const providers = [
    { id: 'all', name: 'Todos los proveedores', icon: '/assets/drop-provider1.png' },
    { id: 'evolution', name: 'Evolution', icon: null },
    { id: 'pragmatic', name: 'Pragmatic Play', icon: null },
    { id: 'ezugi', name: 'Ezugi', icon: null },
    { id: 'netent', name: 'NetEnt', icon: null },
    { id: 'microgaming', name: 'Microgaming', icon: null },
    { id: 'playtech', name: 'Playtech', icon: null },
  ];

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (gameTypesRef.current && !gameTypesRef.current.contains(event.target)) {
        setShowGameTypes(false);
      }
      if (providersRef.current && !providersRef.current.contains(event.target)) {
        setShowProviders(false);
      }
      if (mobileFilterRef.current && !mobileFilterRef.current.contains(event.target)) {
        setShowMobileFilter(false);
      }
    };

    if (showGameTypes || showProviders || showMobileFilter) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showGameTypes, showProviders, showMobileFilter]);

  const handleSearchClick = (e) => {
    if (searchButtonRef.current) {
      const rect = searchButtonRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      setRipple({ x, y, show: true });
      
      setTimeout(() => {
        setRipple({ x: 0, y: 0, show: false });
      }, 600);
    }
  };

  return (
    <div className="bg-[#1B1C25] rounded-2xl sm:p-4">
      {/* Mobile Layout */}
      <div className="flex flex-col gap-4 mt-4 lg:hidden">
        {/* Top Row - Back Button + Title + Filter Icon */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 ml-3 sm:ml-5">
            <button 
              onClick={() => navigate(-1)} 
              className="bg-[#7bff00] p-1.5 rounded-full text-black group-hover:scale-110 transition-transform">
              <ChevronLeft size={18} strokeWidth={3} />
            </button>
            <h2 className="text-xl font-bold text-white">
              Proveedores
            </h2>
          </div>
          {/* Filter Icon Button */}
          <button
            onClick={() => setShowMobileFilter(!showMobileFilter)}
            className="mr-5 text-white"
          >
            <img src="/assets/drop-menu.png" alt="Filter" className="w-7 h-5" />
          </button>
        </div>

        {/* Bottom Row - Search Input + BUSCAR Button */}
        <div className="flex items-center gap-3 px-2 sm:px-5">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Busquemos un juego"
              className="pl-10 pr-4 py-2 rounded-2xl h-12 bg-[#15171e] border border-white/3 text-white placeholder-gray-600 focus:outline-none hover:border-white focus:border-[#7bff00] transition-all w-full"
            />
          </div>
          <button
            ref={searchButtonRef}
            onClick={handleSearchClick}
            className="px-4 py-2 rounded-2xl h-10 font-bold text-black transition-all relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #b4ec51, #7bff00)',
            }}
          >
            <span className="relative z-10">BUSCAR</span>
            {ripple.show && (
              <span
                className="absolute rounded-full bg-white animate-ripple pointer-events-none"
                style={{
                  left: `${ripple.x}px`,
                  top: `${ripple.y}px`,
                  transform: 'translate(-50%, -50%)',
                  zIndex: 1,
                }}
              />
            )}
          </button>
        </div>

        {/* Mobile Filter Menu */}
        {showMobileFilter && (
          <div ref={mobileFilterRef} className="px-5 pb-4">
            <div className="bg-[#15171e] rounded-2xl p-4 border border-white/5">
              {/* Game Types */}
              <div className="mb-4">
                <h3 className="text-white font-semibold mb-2">Tipos de juegos</h3>
                <div className="space-y-2">
                  {gameTypes.map((type) => (
                    <button
                      key={type.id}
                      onClick={() => {
                        setSelectedGameType(type.id);
                        setActiveCategory(type.id === 'all' ? 'all' : type.id);
                        setShowMobileFilter(false);
                      }}
                      className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg text-left transition-all ${
                        selectedGameType === type.id
                          ? 'bg-[#8ddb44] text-black'
                          : 'text-white hover:bg-[#252833]'
                      }`}
                    >
                      {type.id === 'all' && (
                        <img src={selectedGameType === type.id ? type.icon1 : type.icon} alt={type.name} className="w-5 h-5" />
                      )}
                      <span className="text-md font-medium">{type.name}</span>
                    </button>
                  ))}
                </div>
              </div>
              {/* Providers */}
              <div>
                <h3 className="text-white font-semibold mb-2">Proveedores</h3>
                <div className="space-y-2">
                  {providers.map((provider) => (
                    <button
                      key={provider.id}
                      onClick={() => {
                        setSelectedProvider(provider.id);
                        setShowMobileFilter(false);
                      }}
                      className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg text-left transition-all ${
                        selectedProvider === provider.id
                          ? 'bg-[#8ddb44] text-black'
                          : 'text-white hover:bg-[#252833]'
                      }`}
                    >
                      {provider.id === 'all' && (
                        <img src={provider.icon} alt={provider.name} className="w-5 h-5" />
                      )}
                      <span className="text-md font-medium">{provider.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Desktop Layout */}
      <div className="hidden lg:flex lg:items-center lg:justify-between gap-4 mt-4">
        {/* Left Side - Back Button + Title */}
        <div className="flex items-center gap-2 ml-5">
          <button 
            onClick={() => navigate(-1)} 
            className="bg-[#7bff00] p-1.5 rounded-full text-black group-hover:scale-110 transition-transform">
            <ChevronLeft size={18} strokeWidth={3} />
          </button>
          <h1 className="text-xl md:text-2xl font-bold text-white">
            {title}
          </h1>
        </div>              

        {/* Right Side - Filter Buttons + Search */}
        <div className="flex items-center gap-3 flex-wrap lg:flex-nowrap">
          {/* Game Types Button with Dropdown */}
          <div className="relative" ref={gameTypesRef}>
            <button
              onClick={() => setShowGameTypes(!showGameTypes)}
              className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-[#1B1C25] border border-white/5 hover:border-[#7bff00]/50 transition-all group"
            >
              <img src="/assets/drop-category.png" alt="List" className="w-5 h-5" />                  
              <span className="text-white my-1 mx-2 text-md font-medium">Tipos de juegos</span>
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center transition-all"
                style={{
                  background: 'linear-gradient(135deg, #b4ec51, #7bff00)',
                }}
              >
                <div className="bg-[#7bff00] p-1.5 rounded-full text-black transition-transform">
                  <ChevronLeft size={16} strokeWidth={3} />
                </div>
              </div>
            </button>

            {/* Dropdown Menu */}
            <div
              className={`absolute right-0 top-full mt-2 w-60 bg-[#1B1C25] rounded-2xl border border-white/5 shadow-2xl overflow-hidden z-50 transition-all duration-300 ease-out ${
                showGameTypes
                  ? 'opacity-100 translate-y-0 pointer-events-auto'
                  : 'opacity-0 -translate-y-2 pointer-events-none'
              }`}
            >
              {/* Menu Items */}
              <div className="max-h-60 overflow-y-auto bg-[#1B1C25] rounded-b-2xl" style={{ scrollbarColor: '#7bff00 rgba(27, 28, 37, 0.3)', scrollbarWidth: 'medium' }}>
                {gameTypes.map((type, index) => (
                  <button
                    key={type.id}
                    onClick={() => {
                      setSelectedGameType(type.id);
                      setActiveCategory(type.id === 'all' ? 'all' : type.id);
                      setShowGameTypes(false);
                    }}
                    className={`w-52 flex items-center gap-3 px-4 my-2 ml-3 rounded-lg h-10 text-left transition-all ${
                      selectedGameType === type.id
                        ? 'bg-[#8ddb44] text-black'
                        : 'text-white hover:bg-[#252833]'
                    }`}
                    style={showGameTypes ? {
                      animation: `fadeInUp 0.3s ease-out ${index * 0.05}s both`,
                    } : {}}
                  >
                    {type.id === 'all' && (
                      <span className={selectedGameType === type.id ? 'text-black' : 'text-white'}>
                        <img src={selectedGameType === type.id ? type.icon1 : type.icon} alt={type.name} className="w-5 h-5" />
                      </span>
                    )}
                    <span className="text-md font-medium">{type.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Providers Button with Dropdown */}
          <div className="relative" ref={providersRef}>
            <button
              onClick={() => setShowProviders(!showProviders)}
              className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-[#1B1C25] border border-white/5 hover:border-[#7bff00]/50 transition-all group"
            >
              <img src="/assets/drop-provider.png" alt="Providers" className="w-5 h-5" />
              <span className="text-white my-1 mx-2 text-md font-medium">Proveedores</span>
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center transition-all"
                style={{
                  background: 'linear-gradient(135deg, #b4ec51, #7bff00)',
                }}
              >
                <div className="bg-[#7bff00] p-1.5 rounded-full text-black transition-transform">
                  <ChevronLeft size={16} strokeWidth={3} />
                </div>
              </div>
            </button>

            {/* Dropdown Menu */}
            <div
              className={`absolute right-0 top-full mt-2 w-72 bg-[#1B1C25] rounded-2xl border border-white/5 shadow-2xl overflow-hidden z-50 transition-all duration-300 ease-out ${
                showProviders
                  ? 'opacity-100 translate-y-0 pointer-events-auto'
                  : 'opacity-0 -translate-y-2 pointer-events-none'
              }`}
            >
              {/* Menu Items */}
              <div className="max-h-60 overflow-y-auto bg-[#1B1C25] rounded-b-2xl" style={{ scrollbarColor: '#7bff00 rgba(27, 28, 37, 0.3)', scrollbarWidth: 'medium' }}>
                {providers.map((provider, index) => (
                  <button
                    key={provider.id}
                    onClick={() => {
                      setSelectedProvider(provider.id);
                      setShowProviders(false);
                    }}
                    className={`w-64 flex items-center gap-3 px-4 my-2 ml-3 rounded-lg h-10 text-left transition-all ${
                      selectedProvider === provider.id
                        ? 'bg-[#8ddb44] text-black'
                        : 'text-white hover:bg-[#252833]'
                    }`}
                    style={showProviders ? {
                      animation: `fadeInUp 0.3s ease-out ${index * 0.05}s both`,
                    } : {}}
                  >
                    {provider.id === 'all' && (
                      <span className={selectedProvider === provider.id ? 'text-black' : 'text-white'}>
                        <img src={provider.icon} alt={provider.name} className="w-5 h-5" />
                      </span>
                    )}
                    <span className="text-md font-medium">{provider.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Busquemos un juego"
              className="pl-10 pr-4 py-2 rounded-2xl h-12 bg-[#15171e] border border-white/5 text-white placeholder-gray-600 focus:outline-none hover:border-white focus:border-[#7bff00] transition-all w-72"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchGame;
