import React, { useEffect, useRef } from "react";
import { ArrowUpRight, Dumbbell, Flame, Trophy, HeartPulse } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const disciplines = [
  {
    num: "01",
    title: "Weightlifting Specialist",
    desc: "Customized barbell & hypertrophy programming to maximize strength and lean muscle.",
    Icon: Dumbbell,
  },
  {
    num: "02",
    title: "Fat Loss Experts",
    desc: "High-efficiency metabolic conditioning paired with sustainable nutrition coaching.",
    Icon: Flame,
  },
  {
    num: "03",
    title: "Championship Athletes",
    desc: "Competition-grade prep focused on peak conditioning, symmetry, and stage readiness.",
    Icon: Trophy,
  },
  {
    num: "04",
    title: "Functional Training",
    desc: "Mobility, core stability, and athletic endurance built for real-world performance.",
    Icon: HeartPulse,
  },
];

const Trainers = () => {
  const gridRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".trainer-card",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 82%",
          },
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="bg-black text-white py-14 lg:py-20 px-6 md:px-12 lg:px-16 overflow-hidden">
      <div ref={gridRef} className="max-w-[1440px] w-full mx-auto space-y-12 lg:space-y-16">
        {/* UPPER 12-COLUMN EDITORIAL VISUAL SHOWCASE */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* FEATURED WIDE CARD */}
          <div className="trainer-card md:col-span-6 h-[380px] lg:h-[480px] overflow-hidden group relative rounded-2xl border border-white/12 bg-[#0a0a0a]">
            <img
              src="https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=1600&auto=format&fit=crop"
              alt="Strength Coach"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover transform-gpu will-change-transform transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent pointer-events-none" />
            <div className="absolute top-5 left-5 right-5 flex items-center justify-between text-[10px] font-mono tracking-[0.25em] uppercase text-white/75">
              <span className="bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/15">
                [ 01 ] POWER &amp; HYPERTROPHY
              </span>
              <span className="w-8 h-8 rounded-full bg-white/10 group-hover:bg-red-600 flex items-center justify-center transition-colors duration-300">
                <ArrowUpRight size={14} />
              </span>
            </div>
            <div className="absolute bottom-6 left-6 right-6 z-10">
              <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-white">
                Strength Coach
              </h2>
              <p className="text-sm text-white/70 mt-2 max-w-md">
                Customized programs to maximize muscle, endurance, and athletic performance.
              </p>
            </div>
          </div>

          {/* TALL PORTRAIT 1 */}
          <div className="trainer-card md:col-span-3 h-[380px] lg:h-[480px] overflow-hidden group relative rounded-2xl border border-white/12 bg-[#0a0a0a]">
            <img
              src="/Images/D3.jpeg"
              alt="1-on-1 Coaching"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-top transform-gpu will-change-transform transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />
            <div className="absolute top-5 left-5 text-[10px] font-mono tracking-[0.25em] uppercase text-white/80 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/15">
              [ 02 ] DISCIPLINE
            </div>
            <div className="absolute bottom-6 left-6 right-6 z-10">
              <h3 className="text-2xl font-bold tracking-tight text-white">
                1-on-1 Coaching
              </h3>
              <p className="text-xs text-white/65 mt-1.5 leading-relaxed">
                Dedicated form, nutrition, and accountability.
              </p>
            </div>
          </div>

          {/* TALL PORTRAIT 2 */}
          <div className="trainer-card md:col-span-3 h-[380px] lg:h-[480px] overflow-hidden group relative rounded-2xl border border-white/12 bg-[#0a0a0a]">
            <img
              src="/Images/editorial-strength-coach.jpg"
              alt="Personal Trainers"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-top transform-gpu will-change-transform transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />
            <div className="absolute top-5 left-5 text-[10px] font-mono tracking-[0.25em] uppercase text-red-400 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/15">
              [ 03 ] CERTIFIED PROS
            </div>
            <div className="absolute bottom-6 left-6 right-6 z-10">
              <h3 className="text-2xl font-bold tracking-tight text-white">
                Personal Trainers
              </h3>
              <p className="text-xs text-white/65 mt-1.5 leading-relaxed">
                Build strength and stay motivated every session.
              </p>
            </div>
          </div>
        </div>

        {/* LOWER 4-COLUMN ARCHITECTURAL DISCIPLINE MATRIX */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-b border-white/12 divide-y sm:divide-y-0 sm:divide-x divide-white/12">
          {disciplines.map(({ num, title, desc, Icon }) => (
            <div
              key={num}
              className="trainer-card group relative p-7 lg:p-8 flex flex-col justify-between gap-8 hover:bg-[#0b0b0b] transition-colors duration-500 cursor-default"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono tracking-[0.25em] text-red-500 font-semibold">
                  [{num}]
                </span>
                <Icon
                  size={24}
                  className="text-white/50 group-hover:text-red-500 group-hover:scale-110 transition-all duration-300"
                />
              </div>

              <div>
                <h3 className="text-lg lg:text-xl font-bold tracking-tight text-white group-hover:text-red-500 transition-colors duration-300">
                  {title}
                </h3>
                <p className="text-sm text-white/55 group-hover:text-white/75 mt-2.5 leading-relaxed transition-colors duration-300">
                  {desc}
                </p>
              </div>

              {/* BOTTOM RED HOVER LINE */}
              <div className="w-full h-[2px] bg-white/10 overflow-hidden">
                <div className="w-full h-full bg-red-600 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trainers;
