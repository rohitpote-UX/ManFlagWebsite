import React from "react";
import Counter from "./Counter";

const StatsCard = ({ title, text, number, image }) => {
  return (
    <div className="border border-[#1a1a1a] p-6 md:p-7 flex flex-col justify-between h-full min-h-[260px] group hover:bg-[#0e0e0e] transition-colors duration-500 cursor-pointer overflow-hidden transform-gpu">

      <p className="text-[11px] tracking-[0.22em] uppercase text-gray-400 group-hover:text-red-500 transition-colors duration-300 font-medium">
        {title}
      </p>

      <div className="my-4">
        {number ? (
          <div className="group-hover:scale-105 transition-transform duration-300 origin-left">
            <Counter value={number} />
          </div>
        ) : (
          <p className="text-sm md:text-base font-medium text-gray-300 group-hover:text-white transition-colors duration-300 leading-snug">
            {text}
          </p>
        )}
      </div>

      <div className="relative w-full h-[140px] rounded-xl overflow-hidden border border-white/5">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
      </div>

    </div>
  );
};

export default StatsCard;