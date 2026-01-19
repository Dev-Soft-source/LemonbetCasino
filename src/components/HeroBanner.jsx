import React, { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const bannerSlides = [
  {
    id: 1,
    title: "SEASON STARTED!",
    subtitle: "Catch the best European matches",
    buttonText: "BET AND WIN BIG!",
    image:
      "https://images.unsplash.com/photo-1767729790212-661953ecaa90?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHwxfHxzb2NjZXIlMjBmb290YmFsbCUyMHN0YWRpdW0lMjBFdXJvcGVhbiUyMHNwb3J0c3xlbnwwfHx8fDE3Njg2NzQ4MTN8MA&ixlib=rb-4.1.0&q=85",
    leagues: ["⚽", "🏆", "⚡", "🎯"],
  },
  {
    id: 2,
    title: "LIVE BETTING!",
    subtitle: "Bet on live matches now",
    buttonText: "JOIN THE ACTION!",
    image:
      "https://images.unsplash.com/photo-1747213286331-0f00410a62e2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHwyfHxzb2NjZXIlMjBmb290YmFsbCUyMHN0YWRpdW0lMjBFdXJvcGVhbiUyMHNwb3J0c3xlbnwwfHx8fDE3Njg2NzQ4MTN8MA&ixlib=rb-4.1.0&q=85",
    leagues: ["🏅", "⭐", "💫", "🔥"],
  },
  {
    id: 3,
    title: "CHAMPIONS LEAGUE!",
    subtitle: "Watch the biggest games",
    buttonText: "BET NOW!",
    image:
      "https://images.unsplash.com/photo-1747213286332-b9b1d79cf889?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHwzfHxzb2NjZXIlMjBmb290YmFsbCUyMHN0YWRpdW0lMjBFdXJvcGVhbiUyMHNwb3J0c3xlbnwwfHx8fDE3Njg2NzQ4MTN8MA&ixlib=rb-4.1.0&q=85",
    leagues: ["🎪", "🎨", "🌟", "✨"],
  },
  {
    id: 4,
    title: "PREMIER LEAGUE!",
    subtitle: "Top English football action",
    buttonText: "PLACE YOUR BET!",
    image:
      "https://images.unsplash.com/photo-1767729790212-661953ecaa90?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHwxfHxzb2NjZXIlMjBmb290YmFsbCUyMHN0YWRpdW0lMjBFdXJvcGVhbiUyMHNwb3J0c3xlbnwwfHx8fDE3Njg2NzQ4MTN8MA&ixlib=rb-4.1.0&q=85",
    leagues: ["👑", "🏴󠁧󠁢󠁥󠁮󠁧󠁿", "⚡", "🎭"],
  },
  {
    id: 5,
    title: "LA LIGA FEVER!",
    subtitle: "Spanish football excellence",
    buttonText: "START BETTING!",
    image:
      "https://images.unsplash.com/photo-1747213286331-0f00410a62e2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHwyfHxzb2NjZXIlMjBmb290YmFsbCUyMHN0YWRpdW0lMjBFdXJvcGVhbiUyMHNwb3J0c3xlbnwwfHx8fDE3Njg2NzQ4MTN8MA&ixlib=rb-4.1.0&q=85",
    leagues: ["🇪🇸", "⭐", "🎯", "🏆"],
  },
  {
    id: 6,
    title: "BUNDESLIGA ACTION!",
    subtitle: "German football at its best",
    buttonText: "BET TODAY!",
    image:
      "https://images.unsplash.com/photo-1747213286332-b9b1d79cf889?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHwzfHxzb2NjZXIlMjBmb290YmFsbCUyMHN0YWRpdW0lMjBFdXJvcGVhbiUyMHNwb3J0c3xlbnwwfHx8fDE3Njg2NzQ4MTN8MA&ixlib=rb-4.1.0&q=85",
    leagues: ["🇩🇪", "⚽", "💪", "🔥"],
  },
];

const HeroBanner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [nextSlide, setNextSlide] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(interval);
  }, [currentSlide, isPaused]);

  const handleNext = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      const next = (currentSlide + 1) % bannerSlides.length;
      setNextSlide(next);
      setTimeout(() => {
        setCurrentSlide(next);
        setIsAnimating(false);
      }, 10); // Minimal timeout for instant switch
    }
  };

  const handlePrev = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      const prev =
        (currentSlide - 1 + bannerSlides.length) % bannerSlides.length;
      setNextSlide(prev);
      setTimeout(() => {
        setCurrentSlide(prev);
        setIsAnimating(false);
      }, 10);
    }
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = () => {
    if (touchStartX.current - touchEndX.current > 50) handleNext();
    if (touchEndX.current - touchStartX.current > 50) handlePrev();
  };

  const slide = bannerSlides[currentSlide];

  return (
    <div
      data-testid="hero-banner"
      className="relative mt-12 h-[400px] overflow-hidden bg-[#111] rounded-2xl font-sans group"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Background Image Layer */}
      <div className="absolute inset-0 z-0">
        <img
          src={slide.image}
          alt="Background"
          className="w-full h-full object-cover object-right opacity-80"
        />
        {/* Dark Overlay to make text readable */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />
      </div>

      {/* Decorative Lemons - Floating on top of the image */}
      <div className="absolute top-[-20px] left-[40%] text-7xl opacity-90 rotate-12 z-20 pointer-events-none">
        🍋
      </div>
      <div className="absolute bottom-10 left-[35%] text-8xl opacity-100 -rotate-12 z-20 pointer-events-none drop-shadow-2xl">
        🍋
      </div>
      <div className="absolute bottom-[-20px] right-[-20px] text-9xl opacity-30 blur-[2px] z-20 pointer-events-none">
        🍋
      </div>

      {/* Content Overlay */}
      <div className="relative z-30 h-full flex flex-col justify-center px-20">
        <div className="max-w-2xl space-y-6">
          <div className="space-y-2">
            <p className="text-white text-xl font-bold tracking-tight drop-shadow-lg">
              {slide.subtitle}
            </p>
            <h1 className="text-7xl font-black text-[#7bff00]   leading-tight  drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)]">
              {slide.title}
            </h1>
          </div>

          <button
            data-testid="banner-cta-button"
            className="px-12 py-4 rounded-full text-black font-black text-lg uppercase tracking-wider transition-all hover:scale-105 active:translate-y-1"
            style={{
              background: "linear-gradient(to bottom, #b4ec51, #7dbb00)",
              boxShadow: "0 6px 0px #5a8500, 0 10px 20px rgba(0,0,0,0.3)",
            }}
          >
            {slide.buttonText}
          </button>
        </div>
      </div>

      {/* Brand Logo - Top Right */}
      <div className="absolute top-10 right-10 z-40 flex items-center gap-2">
        <div className="flex items-center gap-1 bg-black/20 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10">
          <span className="text-2xl">🍋</span>
          <span className="text-white font-bold text-xl tracking-tight">
            Lemonbet
          </span>
        </div>
      </div>

      {/* Navigation Controls */}
      <button
        onClick={handlePrev}
        className="absolute left-1 top-1/2 -translate-y-1/2 z-40 text-white/30 hover:text-white transition-colors opacity-0 group-hover:opacity-100"
      >
        <ChevronLeft className="w-10 h-10" strokeWidth={3} />
      </button>

      <button
        onClick={handleNext}
        className="absolute right-1 top-1/2 -translate-y-1/2 z-40 text-white/30 hover:text-white transition-colors opacity-0 group-hover:opacity-100"
      >
        <ChevronRight className="w-10 h-10" strokeWidth={3} />
      </button>

      {/* Pagination Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-40">
        {bannerSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              if (!isAnimating) {
                setIsAnimating(true);
                setNextSlide(index);
                setTimeout(() => {
                  setCurrentSlide(index);
                  setIsAnimating(false);
                }, 10);
              }
            }}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === currentSlide ? "bg-white w-8" : "bg-white/30 w-2"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroBanner;
