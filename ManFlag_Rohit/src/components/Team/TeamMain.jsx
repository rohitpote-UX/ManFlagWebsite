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
   <div ref={containerRef}>
     <div className="w-full bg-black text-white flex flex-col md:flex-row items-start pb-0 px-6 md:px-10 lg:px-16 mt-10 gap-8 md:gap-0">
     

      {/* LEFT SIDE */}
      <div className="w-full md:w-2/3 team-fade">
        <p className="text-gray-400 tracking-widest text-xs md:text-sm mb-4 md:mb-6">
          • FITNESS PROGRAMS
        </p>

        <h1 className="text-[16vw] sm:text-[14vw] md:text-[100px] lg:text-[130px] leading-[0.9] font-extrabold uppercase text-red-600 font-[t2] tracking-tight">
          BUILT TO
          <br />
          <span className="text-gray-300">TRANSFORM</span>
        </h1>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-full md:w-1/3 flex justify-start md:justify-end team-fade">
        <p className="text-gray-400 max-w-sm text-left md:text-right leading-relaxed tracking-wide text-sm md:text-base">
          Elite training programs designed to push your limits,
          build unstoppable strength, and transform your body
          into its strongest and most confident version.
        </p>
      </div>

    
    </div>
    <Trainers/>
   </div>
  );
};

export default TeamMain;