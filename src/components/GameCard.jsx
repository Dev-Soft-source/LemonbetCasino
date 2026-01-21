import React from "react";

const GameCard = ({ name, provider, image, rtp }) => {
  return (
    <div className="relative group w-48 h-64 rounded-xl overflow-hidden cursor-pointer transition-transform duration-200 ">
      <img
        src={image}
        alt={name}
        className="w-full h-full object-cover transition-all duration-200 group-hover:blur-md group-hover:brightness-50"
      />

      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <div className="w-12 h-12  flex items-center justify-center text-white text-xl  backdrop-blur-sm">
          ▶
        </div>
      </div>

      <div className="absolute bottom-2 left-0 w-full text-center  opacity-0  group-hover:opacity-100 transition-opacity duration-200">
        <p className="text-white font-semibold leading-none mb-2">{name}</p>
        <p className="text-white text-xs opacity-80 leading-none mb-2">
          {provider}
        </p>
      </div>
    </div>
  );
};

export default GameCard;
