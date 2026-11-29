import React, { useEffect, useRef } from "react";
import { Medal } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const HeadTag = () => {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const descRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax effect for the massive MANFLAG text
      gsap.to(textRef.current, {
        y: 200,
        opacity: 0,
        scale: 0.9,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Subtle parallax for description
      gsap.to(descRef.current, {
        y: 100,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-screen flex items-center pointer-events-none font-[M2] overflow-hidden">

      {/* BIG TYPOGRAPHY */}
      <div ref={textRef} className="absolute left-6 md:left-10 top-[22%] md:top-[28%] z-10 w-[90vw] md:w-auto will-change-transform">

        <h1 className="text-[19vw] sm:text-[20vw] md:text-[14vw] leading-[0.85] font-extrabold lg:mt-[1vw] text-white font-[t2] tracking-tight">
          <span className="text-red-700">MAN</span>FLAG
        </h1>

        <h2 className="text-[19vw] sm:text-[16vw] md:text-[14vw] leading-[0.85] font-extrabold font-[t2] text-white ml-[8vw] sm:ml-[30vw] lg:ml-[35vw] lg:mt-[4vw] tracking-tight flex items-start gap-2">
          FIT<span className="text-red-700">NESS</span>
          <Medal className="w-[4vw] h-[4vw] md:hidden text-red-700 mt-2 opacity-80" />
        </h2>
      </div>

      {/* DESCRIPTION */}
      <div ref={descRef} className="absolute left-6 sm:left-auto sm:right-6 md:right-10 top-[48%] sm:top-[55%] md:top-[50%] 
      w-[75vw] sm:w-[260px] md:w-[320px] 
      text-[10px] sm:text-xs md:text-sm 
      leading-5 md:leading-6 text-white/80 tracking-wide 
      z-10 pointer-events-auto lg:mt-[2vw] lg:ml-[0vw] will-change-transform">

        <p className="border-l border-red-700 pl-3 sm:border-none sm:pl-0 text-left sm:text-right">
          EMPOWERING FITNESS SINCE 2018.
          WE BUILD STRONGER BODIES AND CONFIDENT MINDS THROUGH
          DISCIPLINE, TRAINING AND CONSISTENCY.
        </p>

      </div>

      {/* BOTTOM LEFT */}
      <div className="absolute bottom-6 sm:bottom-8 left-4 sm:left-6 md:left-10 
      text-[10px] sm:text-xs md:text-sm 
      tracking-widest text-white/70 z-10 pointer-events-auto">
        CERTIFIED PRO EXPERT
      </div>

    </div>
  );
};

export default HeadTag;