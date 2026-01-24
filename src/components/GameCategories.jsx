import React from "react";
import { Link } from "react-router-dom";
import { PATHS } from "../features/navigation/paths";

const categories = [
  {
    title: "Sport",
    subtitle: "Betting",
    image: "/assets/images/sport.png",
    path: PATHS.sport,
  },
  {
    title: "Casino",
    subtitle: "Games",
    image: "/assets/images/slot.png",
    path: PATHS.casino,
  },
  {
    title: "Live",
    subtitle: "Casino",
    image: "/assets/images/live.png",
    path: PATHS.liveCasino,
  },
  
  {
    title: "Crash",
    subtitle: "Games",
    image: "/assets/images/fast.png",
    path: PATHS.crash,
  },
];

const GameCategories = () => {
  return (
    <section
      data-testid="game-categories"
      className="py-4 "
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 lg:gap-1 h-64">
        {categories.map((category, index) => (
          <div
            key={index}
            data-testid={`category-${category.title.toLowerCase()}`}
            
            className="relative group cursor-pointer rounded-xl overflow-hidden h-60 bg-[#1B1C25] border border-white/5 transition-all"
          >
          <Link to={category.path}>
          
          <img src={category.image} alt={category.title} className="w-full h-64" />
          </Link>

          </div>
        ))}
      </div>
    </section>
  );
};

export default GameCategories;
