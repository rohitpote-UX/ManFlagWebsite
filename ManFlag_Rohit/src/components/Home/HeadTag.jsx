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
      <div ref={textRef} className="absolute left-6 md:left-12 lg:left-16 top-[18%] md:top-[24%] z-10 w-[90vw] md:w-auto will-change-transform">
        <p className="text-[10px] sm:text-xs tracking-[0.3em] uppercase text-white/70 mb-3 md:mb-5 font-sans font-medium">
          • ELITE STRENGTH &amp; TRANSFORMATION
        </p>

        <h1 className="text-[18vw] sm:text-[17vw] md:text-[12.5vw] lg:text-[11.5vw] leading-[0.86] font-extrabold text-white font-[t2] tracking-tight">
          <span className="text-red-600">MAN</span>FLAG
        </h1>

        <h2 className="text-[18vw] sm:text-[15vw] md:text-[12.5vw] lg:text-[11.5vw] leading-[0.86] font-extrabold font-[t2] text-white ml-[6vw] sm:ml-[24vw] lg:ml-[28vw] mt-2 lg:mt-4 tracking-tight flex items-start gap-3">
          FIT<span className="text-red-600">NESS</span>
          <Medal className="w-[5vw] h-[5vw] md:hidden text-red-600 mt-2 opacity-85" />
        </h2>
      </div>

      {/* DESCRIPTION */}
      <div
        ref={descRef}
        className="absolute left-6 sm:left-auto sm:right-8 md:right-12 lg:right-16 top-[47%] sm:top-[58%] md:top-[54%]
        w-[82vw] sm:w-[280px] md:w-[340px]
        text-[11px] sm:text-xs md:text-sm
        leading-relaxed text-white/80 tracking-wider font-sans
        z-10 pointer-events-auto will-change-transform"
      >
        <p className="border-l-2 border-red-600 pl-3.5 sm:border-l-0 sm:border-r-2 sm:pr-4 sm:pl-0 text-left sm:text-right">
          EMPOWERING FITNESS SINCE 2018.
          WE BUILD STRONGER BODIES AND CONFIDENT MINDS THROUGH
          DISCIPLINE, TRAINING AND CONSISTENCY.
        </p>
      </div>

      {/* BOTTOM LEFT */}
      <div className="hidden md:flex items-center gap-3 absolute bottom-8 left-12 lg:left-16
      text-xs tracking-[0.25em] text-white/75 z-10 pointer-events-auto font-sans">
        <span className="w-8 h-[1px] bg-red-600" />
        CERTIFIED PRO EXPERT
      </div>

      {/* SCROLL INDICATOR */}
      <div className="hidden md:flex flex-col items-center gap-2 absolute bottom-6 left-1/2 -translate-x-1/2 z-10 pointer-events-none">
        <span className="text-[9px] tracking-[0.35em] uppercase text-white/50 font-sans">SCROLL</span>
        <span className="w-[1px] h-7 bg-gradient-to-b from-red-600 to-transparent animate-pulse" />
      </div>

    </div>
  );
};

export default HeadTag;