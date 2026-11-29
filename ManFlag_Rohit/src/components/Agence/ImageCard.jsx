import React from "react";

const images = [
  "https://images.unsplash.com/photo-1605296867304-46d5465a13f1",
  "https://images.unsplash.com/photo-1517836357463-d25dfeac3438",
  "https://images.unsplash.com/photo-1599058917765-a780eda07a3e",
  "https://images.unsplash.com/photo-1540497077202-7c8a3999166f"
];

const ImageCard = () => {
  return (
    <div className="relative w-full h-full min-h-[300px] overflow-hidden group">

      {/* BIG IMAGE */}
      <img
        src={images[0]}
        alt="ManFlag Gym Floor"
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
      <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between text-[11px] tracking-[0.22em] uppercase text-white/80">
        <span>MANFLAG ARENA</span>
        <span className="text-red-500 font-semibold">EST. 2018</span>
      </div>

    </div>
  );
};

export default ImageCard;