import React from "react";

const GridLines = () => {
  return (
    <div className="absolute inset-0 pointer-events-none">

      {/* vertical */}
      <div className="absolute left-1/4 top-0 bottom-0 w-[1px] bg-[#1a1a1a]" />
      <div className="absolute left-2/4 top-0 bottom-0 w-[1px] bg-[#1a1a1a]" />
      <div className="absolute left-3/4 top-0 bottom-0 w-[1px] bg-[#1a1a1a]" />

      {/* horizontal */}
      <div className="absolute top-1/3 left-0 right-0 h-[1px] bg-[#1a1a1a]" />
      <div className="absolute top-2/3 left-0 right-0 h-[1px] bg-[#1a1a1a]" />

    </div>
  );
};

export default GridLines;