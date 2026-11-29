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
    <section className="bg-black text-white py-12 lg:py-20 px-6 md:px-12 lg:px-16 flex flex-col overflow-hidden">

      {/* GRID */}
      <div ref={gridRef} className="max-w-[1440px] w-full mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-3 gap-5 lg:gap-5 lg:h-[780px]">

        {/* IMAGE BLOCK */}
        <div className="trainer-card col-span-1 sm:col-span-2 lg:col-span-2 row-span-1 min-h-[360px] lg:row-span-2 overflow-hidden group relative rounded-2xl border border-neutral-800">
          <img
            src="https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=1600&auto=format&fit=crop"
            alt="Strength Coach"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover transform-gpu will-change-transform transition-transform duration-700 ease-out group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />
          <div className="absolute bottom-6 left-6 right-6 z-10 flex items-end justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.25em] text-red-500 font-semibold mb-1">01 / COACHING</p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight drop-shadow-lg">Strength Coach</h2>
            </div>
          </div>
        </div>

        {/* ICON BLOCK */}
        <div className="trainer-card flex flex-col items-center justify-center border border-neutral-800 rounded-2xl p-6 py-10 lg:py-0 hover:bg-neutral-900/70 transition-all duration-300 hover:border-red-600/50 hover:shadow-[0_0_30px_rgba(220,38,38,0.1)] group">
          <Dumbbell size={40} className="mb-4 text-neutral-300 group-hover:text-red-500 group-hover:scale-110 transition-all duration-300" />
          <p className="text-sm font-medium tracking-wide text-neutral-300 text-center group-hover:text-white transition-colors">
            Weightlifting Specialist
          </p>
        </div>

        {/* TEXT BLOCK */}
        <div className="trainer-card flex items-center border border-neutral-800 rounded-2xl p-7 hover:bg-neutral-900/70 transition-all duration-300 hover:border-red-600/50 hover:shadow-[0_0_30px_rgba(220,38,38,0.1)] group">
          <p className="text-sm md:text-base leading-relaxed text-neutral-400 group-hover:text-neutral-200 transition-colors">
            Our elite trainers build customized programs to maximize muscle,
            endurance and athletic performance.
          </p>
        </div>

        {/* IMAGE BLOCK */}
        <div className="trainer-card col-span-1 sm:col-span-2 lg:col-span-1 min-h-[300px] lg:row-span-2 overflow-hidden rounded-2xl group relative border border-neutral-800 hover:border-red-600/50 transition-colors duration-300">
          <img
            src="/Images/D3.jpeg"
            alt="Personal Coaching"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover transform-gpu will-change-transform transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-5 left-5 z-10">
            <p className="text-[10px] uppercase tracking-[0.25em] text-red-500 font-semibold">02 / DISCIPLINE</p>
            <p className="text-lg font-bold text-white">1-on-1 Coaching</p>
          </div>
        </div>

        {/* TITLE BLOCK */}
        <div className="trainer-card relative flex items-center justify-center border border-neutral-800 rounded-2xl p-6 text-red-600 font-[t3] hover:bg-neutral-900/70 transition-all duration-500 hover:border-red-600/50 hover:shadow-[0_0_30px_rgba(220,38,38,0.15)] group cursor-default overflow-hidden">
          <img
            src="/Images/editorial-strength-coach.jpg"
            alt="Personal Trainers"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-25 transition-opacity duration-700 pointer-events-none"
          />
          <h2 className="relative z-10 text-2xl lg:text-3xl font-bold text-center tracking-wide group-hover:scale-105 group-hover:text-white transition-all duration-300">
            Personal Trainers
          </h2>
        </div>

        {/* ICON BLOCK */}
        <div className="trainer-card flex flex-col items-center justify-center border border-neutral-800 rounded-2xl p-6 py-10 lg:py-0 hover:bg-neutral-900/70 transition-all duration-300 hover:border-red-600/50 hover:shadow-[0_0_30px_rgba(220,38,38,0.1)] group">
          <Flame size={40} className="mb-4 text-neutral-300 group-hover:text-red-500 group-hover:scale-110 transition-all duration-300" />
          <p className="text-sm font-medium tracking-wide text-neutral-300 group-hover:text-white transition-colors">
            Fat Loss Experts
          </p>
        </div>

        {/* TEXT BLOCK */}
        <div className="trainer-card flex items-center border border-neutral-800 rounded-2xl p-7 hover:bg-neutral-900/70 transition-all duration-300 hover:border-red-600/50 hover:shadow-[0_0_30px_rgba(220,38,38,0.1)] group">
          <p className="text-sm md:text-base leading-relaxed text-neutral-400 group-hover:text-neutral-200 transition-colors">
            Build strength, burn fat and stay motivated with guidance from
            certified professionals.
          </p>
        </div>

        {/* ICON BLOCK */}
        <div className="trainer-card flex flex-col items-center justify-center border border-neutral-800 rounded-2xl p-6 py-10 lg:py-0 hover:bg-neutral-900/70 transition-all duration-300 hover:border-red-600/50 hover:shadow-[0_0_30px_rgba(220,38,38,0.1)] group">
          <Trophy size={40} className="mb-4 text-neutral-300 group-hover:text-red-500 group-hover:scale-110 transition-all duration-300" />
          <p className="text-sm font-medium tracking-wide text-neutral-300 group-hover:text-white transition-colors">
            Championship Athletes
          </p>
        </div>

        {/* ICON BLOCK */}
        <div className="trainer-card flex flex-col items-center justify-center border border-neutral-800 rounded-2xl p-6 py-10 lg:py-6 hover:bg-neutral-900/70 transition-all duration-300 hover:border-red-600/50 hover:shadow-[0_0_30px_rgba(220,38,38,0.1)] group">
          <HeartPulse size={40} className="mb-4 text-red-600 group-hover:scale-110 transition-transform duration-300" />
          <p className="text-sm font-medium tracking-wide text-neutral-300 group-hover:text-white transition-colors">
            Functional Training
          </p>
        </div>

      </div>

    </section>
  );
};

export default Trainers;