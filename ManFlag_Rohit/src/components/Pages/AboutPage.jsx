import React from "react";
import About from "../Agence/About";
import Story from "../Projects/Story";
import Footer from "../Home/Footer";
import StackSection from "../3d/StackSection";

const AboutPage = () => {
  return (
    <div>

      {/* BIG MARQUEE TYPOGRAPHY */}
      <div className="w-full overflow-hidden bg-black py-4 border-b border-neutral-800">
        <div className="flex whitespace-nowrap animate-marquee text-[8vw] font-extrabold tracking-tight text-white/20">
          <span className="mx-8">ABOUT MANFLAG</span>
          <span className="mx-8">CREATIVE DEVELOPMENT</span>
          <span className="mx-8">DIGITAL EXPERIENCES</span>
          <span className="mx-8">ABOUT MANFLAG</span>
          <span className="mx-8">CREATIVE DEVELOPMENT</span>
          <span className="mx-8">DIGITAL EXPERIENCES</span>
          <span className="mx-8">ABOUT MANFLAG</span>
          <span className="mx-8">CREATIVE DEVELOPMENT</span>
          <span className="mx-8">DIGITAL EXPERIENCES</span>
          <span className="mx-8">ABOUT MANFLAG</span>
          <span className="mx-8">CREATIVE DEVELOPMENT</span>
          <span className="mx-8">DIGITAL EXPERIENCES</span>
        </div>
      </div>


      <Story />


      <About />

      <Footer />
    </div>
  );
};

export default AboutPage;