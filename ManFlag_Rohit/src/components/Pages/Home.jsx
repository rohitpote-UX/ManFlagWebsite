import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import HomeLanding from "../Home/HomeLanding";
import About from "../Agence/About";
import Story from "../Projects/Story";
import Testimonials from "../Agence/Testimonials";
import TeamMain from "../Team/TeamMain";
import Footer from "../Home/Footer";
import StackSection from "../3d/StackSection";
import BookCall from "../Contact/BookCall";

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const progressRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(progressRef.current, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="w-full bg-black text-white relative">
      {/* TOP SCROLL PROGRESS LINE */}
      <div
        ref={progressRef}
        className="fixed top-0 left-0 right-0 h-[2px] bg-red-600 origin-left scale-x-0 z-50 pointer-events-none"
      />

      <HomeLanding />

      {/* KINETIC EDITORIAL TICKER */}
      <div className="w-full overflow-hidden bg-[#060606] border-y border-white/10 py-3.5 select-none">
        <div className="flex whitespace-nowrap animate-marquee text-[11px] tracking-[0.35em] uppercase text-white/55 font-medium">
          {[...Array(6)].map((_, i) => (
            <span key={i} className="mx-8 flex items-center gap-8">
              <span>MANFLAG FITNESS</span>
              <span className="text-red-600">✦</span>
              <span>STRENGTH &amp; CONDITIONING</span>
              <span className="text-red-600">✦</span>
              <span>EST. 2018</span>
              <span className="text-red-600">✦</span>
              <span>KUSUR / KARAD, INDIA</span>
              <span className="text-red-600">✦</span>
            </span>
          ))}
        </div>
      </div>

      <About />

      <TeamMain />

      <Story />

      <BookCall />

      <StackSection>
        <Testimonials />
      </StackSection>

      <StackSection>
        <Footer />
      </StackSection>
    </div>
  );
};

export default Home;