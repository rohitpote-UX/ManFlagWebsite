import React, { useEffect, useRef } from "react";
import Trainers from "./Trainers";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TeamMain = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".team-fade",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
   <div ref={containerRef} className="bg-black text-white pt-24 lg:pt-32">
     <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
       <div className="flex flex-col md:flex-row items-start md:items-end justify-between pb-10 border-b border-white/10 gap-8 md:gap-12">

        {/* LEFT SIDE */}
        <div className="w-full md:w-2/3 team-fade">
          <p className="text-red-500 tracking-[0.28em] uppercase text-[11px] font-semibold mb-4 md:mb-6">
            [ 02 ] — FITNESS PROGRAMS
          </p>

          <h1 className="text-[14vw] sm:text-[11vw] md:text-[84px] lg:text-[112px] leading-[0.88] font-extrabold uppercase text-red-600 font-[t2] tracking-tight">
            BUILT TO
            <br />
            <span className="text-white">TRANSFORM</span>
          </h1>
        </div>

        {/* RIGHT SIDE */}
        <div className="w-full md:w-1/3 flex flex-col items-start md:items-end gap-4 team-fade">
          <span className="text-[10px] font-mono tracking-[0.28em] uppercase text-white/45">
            04 CORE DISCIPLINES
          </span>
          <p className="text-white/65 max-w-sm text-left md:text-right leading-relaxed tracking-wide text-sm md:text-base">
            Elite training programs designed to push your limits,
            build unstoppable strength, and transform your body
            into its strongest and most confident version.
          </p>
        </div>

      </div>
    </div>
    <Trainers/>
   </div>
  );
};

export default TeamMain;