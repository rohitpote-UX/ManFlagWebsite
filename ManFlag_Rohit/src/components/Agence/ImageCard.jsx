import React from "react";

const images = [
  "https://images.unsplash.com/photo-1605296867304-46d5465a13f1",
  "https://images.unsplash.com/photo-1517836357463-d25dfeac3438",
  "https://images.unsplash.com/photo-1599058917765-a780eda07a3e",
  "https://images.unsplash.com/photo-1540497077202-7c8a3999166f"
];

const ImageCard = () => {
  return (
    <div className="border border-[#1a1a1a]  w-full">

      {/* BIG IMAGE */}
      <img
        src={images[0]}
        alt="gym main"
        className=" w-full h-full object-cover"
      />

      

    </div>
  );
};

export default ImageCard;