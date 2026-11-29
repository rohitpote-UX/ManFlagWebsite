import React, { useEffect, useRef } from "react";
import { Dumbbell, Flame, Trophy, HeartPulse } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Trainers = () => {
  const gridRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".trainer-card",
        { y: 60, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "back.out(1.2)",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 85%",
          },
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="bg-black text-white py-14 lg:py-24 px-6 md:px-10 flex flex-col overflow-hidden">

      {/* GRID */}
      <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-3 gap-6 lg:gap-4 lg:h-[800px]">

        {/* IMAGE BLOCK */}
        <div className="trainer-card col-span-1 sm:col-span-2 lg:col-span-2 row-span-1 min-h-[400px] lg:row-span-2 overflow-hidden group relative rounded-xl lg:rounded-none">
          <img
            src="https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=1600&auto=format&fit=crop"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover transform-gpu will-change-transform transition-transform duration-700 ease-out group-hover:scale-110"
          />

          <div className="absolute p-6 z-10">
            <h2 className="text-4xl font-bold drop-shadow-lg">Strength Coach</h2>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
        </div>

        {/* ICON BLOCK */}
        <div className="trainer-card flex flex-col items-center justify-center border border-neutral-800 rounded-xl py-10 lg:py-0 hover:bg-neutral-900 transition-all duration-300 hover:border-red-600/50 hover:shadow-[0_0_30px_rgba(220,38,38,0.1)] group">
          <Dumbbell size={42} className="mb-4 text-neutral-300 group-hover:text-red-500 group-hover:scale-110 transition-all duration-300" />
          <p className="text-sm text-neutral-400 text-center px-4 group-hover:text-neutral-200 transition-colors">
            Weightlifting Specialist
          </p>
        </div>

        {/* TEXT BLOCK */}
        <div className="trainer-card flex items-center border border-neutral-800 rounded-xl p-6 hover:bg-neutral-900 transition-all duration-300 hover:border-red-600/50 hover:shadow-[0_0_30px_rgba(220,38,38,0.1)] group">
          <p className="text-neutral-400 group-hover:text-neutral-200 transition-colors">
            Our elite trainers build customized programs to maximize muscle,
            endurance and athletic performance.
          </p>
        </div>

        {/* IMAGE BLOCK */}
        <div className="trainer-card col-span-1 sm:col-span-2 lg:col-span-1 min-h-[300px] lg:row-span-2 overflow-hidden rounded-xl group relative border border-neutral-800 hover:border-red-600/50 transition-colors duration-300">
          <img
            src="../../../public/Images/D3.jpeg"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover transform-gpu will-change-transform transition-transform duration-700 ease-out group-hover:scale-110"
          />
        </div>

        {/* TITLE BLOCK */}
        <div className="trainer-card flex items-center justify-center border border-neutral-800 rounded-xl text-red-600 font-[t3] hover:bg-neutral-900 transition-all duration-300 hover:border-red-600/50 hover:shadow-[0_0_30px_rgba(220,38,38,0.1)] group cursor-default">
          <h2 className="text-3xl font-bold text-center group-hover:scale-105 transition-transform duration-300">
            Personal Trainers
          </h2>
        </div>

        {/* ICON BLOCK */}
        <div className="trainer-card flex flex-col items-center justify-center border border-neutral-800 rounded-xl py-10 lg:py-0 hover:bg-neutral-900 transition-all duration-300 hover:border-red-600/50 hover:shadow-[0_0_30px_rgba(220,38,38,0.1)] group">
          <Flame size={42} className="mb-4 text-neutral-300 group-hover:text-red-500 group-hover:scale-110 transition-all duration-300" />
          <p className="text-sm text-neutral-400 group-hover:text-neutral-200 transition-colors">
            Fat Loss Experts
          </p>
        </div>

        {/* TEXT BLOCK */}
        <div className="trainer-card flex items-center border border-neutral-800 rounded-xl p-6 hover:bg-neutral-900 transition-all duration-300 hover:border-red-600/50 hover:shadow-[0_0_30px_rgba(220,38,38,0.1)] group">
          <p className="text-neutral-400 group-hover:text-neutral-200 transition-colors">
            Build strength, burn fat and stay motivated with guidance from
            certified professionals.
          </p>
        </div>

        {/* ICON BLOCK */}
        <div className="trainer-card flex flex-col items-center justify-center border border-neutral-800 rounded-xl py-10 lg:py-0 hover:bg-neutral-900 transition-all duration-300 hover:border-red-600/50 hover:shadow-[0_0_30px_rgba(220,38,38,0.1)] group">
          <Trophy size={42} className="mb-4 text-neutral-300 group-hover:text-red-500 group-hover:scale-110 transition-all duration-300" />
          <p className="text-sm text-neutral-400 group-hover:text-neutral-200 transition-colors">
            Championship Athletes
          </p>
        </div>

        {/* ICON BLOCK */}
        <div className="trainer-card flex flex-col items-center justify-center border border-neutral-800 rounded-xl p-6 py-10 lg:py-6 hover:bg-neutral-900 transition-all duration-300 hover:border-red-600/50 hover:shadow-[0_0_30px_rgba(220,38,38,0.1)] group">
          <HeartPulse size={42} className="mb-4 text-red-600 group-hover:scale-110 transition-transform duration-300" />
          <p className="text-sm text-neutral-400 group-hover:text-neutral-200 transition-colors">
            Functional Training
          </p>
        </div>

      </div>

    </section>
  );
};

export default Trainers;