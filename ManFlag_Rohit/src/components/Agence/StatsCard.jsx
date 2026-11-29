import React from "react";
import Counter from "./Counter";

const StatsCard = ({ title, text, number, image }) => {
  return (
    <div className="border border-[#1a1a1a] p-6 flex flex-col justify-between min-h-[20vh] group hover:bg-[#111] transition-colors duration-500 cursor-pointer overflow-hidden transform-gpu">

      <p className="text-xs tracking-widest text-gray-400 group-hover:text-red-500 transition-colors duration-300">
        {title}
      </p>

      {number ? (
        <div className="group-hover:scale-105 transition-transform duration-300 origin-left">
          <Counter value={number} />
        </div>
      ) : (
        <p className="text-sm text-gray-300 group-hover:text-white transition-colors duration-300">
          {text}
        </p>
      )}

      <div className="w-full h-[120px] mt-3 rounded-lg overflow-hidden">
        <img
          src={image}
          alt="gym"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
      </div>

    </div>
  );
};

export default StatsCard;