import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const works = [
  {
    title: "Body Transformation",
    category: "Fitness Program",
    img: "/Images/Transformation1.jpeg",
    name: "Rahul Sharma",
    opinion: "Lost 18kg in 5 months. The training completely changed my lifestyle and discipline.",
  },
  {
    title: "Strength Training",
    category: "Workout Plan",
    img: "/Images/Transformation2.jpeg",
    name: "Amit Verma",
    opinion: "My strength and endurance improved massively. The workouts were intense but effective.",
  },
  {
    title: "Fat Loss Program",
    category: "Personal Coaching",
    img: "/Images/Transformation3.jpeg",
    name: "Raj Mehta",
    opinion: "Dropped 12kg while maintaining energy and confidence. The guidance was incredible.",
  },
  {
    title: "Muscle Building",
    category: "Gym Training",
    img: "/Images/Transformation4.jpeg",
    name: "Karan Patel",
    opinion: "Gained 7kg of lean muscle with proper diet and structured workouts.",
  },
  {
    title: "Athletic Conditioning",
    category: "Performance Training",
    img: "/Images/Transformation5.jpeg",
    name: "Rohit Singh",
    opinion: "My stamina and agility improved drastically. Perfect program for athletes.",
  },
  {
    title: "Weight Loss Journey",
    category: "Fat Burn Program",
    img: "/Images/Transformation6.jpeg",
    name: "Ranbir Kapoor",
    opinion: "I finally achieved the weight loss I struggled with for years.",
  },
  {
    title: "Lean Muscle Program",
    category: "Muscle Gain",
    img: "/Images/Transformation7.jpeg",
    name: "Arjun Nair",
    opinion: "The workout structure helped me build lean muscle while staying athletic.",
  },
  {
    title: "Full Body Recomposition",
    category: "Transformation",
    img: "/Images/Transformation8.jpeg",
    name: "Siddharth Joshi",
    opinion: "My body fat dropped and muscle definition improved within 4 months.",
  },
];

const Workcards = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".service-item",
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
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
    <section ref={containerRef} className="w-full bg-black text-white py-20 lg:py-32 font-[m1]">
      <div className="max-w-[1600px] mx-auto px-6 md:px-10 lg:px-20">
        
        {/* SECTION HEADER */}
        <div className="mb-16 lg:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <h2 className="text-[12vw] md:text-6xl lg:text-[6vw] font-extrabold uppercase text-white font-[t2] leading-none tracking-tight">
            OUR <span className="text-red-600">SERVICES</span>
          </h2>
          <p className="text-gray-400 text-sm tracking-widest uppercase max-w-xs">
            Elevating performance through structured training and discipline.
          </p>
        </div>

        {/* SERVICES LIST */}
        <div className="flex flex-col border-t border-neutral-900">
          {works.map((work, index) => {
            const num = String(index + 1).padStart(2, "0");

            return (
              <div key={index} className="service-item w-full">
                
                {/* 💻 DESKTOP ROW (Awwwards Style) */}
                <div className="hidden lg:flex group relative border-b border-neutral-900 py-12 px-4 cursor-pointer overflow-hidden items-center justify-between transition-colors duration-500 hover:bg-[#0a0a0a]">
                  
                  {/* Left Content */}
                  <div className="flex items-center gap-16 z-10 w-3/4">
                    <span className="text-3xl font-bold text-red-600 group-hover:text-red-500 transition-colors duration-500 w-12">
                      {num}
                    </span>
                    <div className="flex flex-col gap-3">
                      <h3 className="text-5xl font-extrabold font-[t2] text-white group-hover:translate-x-4 transition-transform duration-500 ease-out">
                        {work.title}
                      </h3>
                      <p className="text-neutral-400 text-lg max-w-xl group-hover:translate-x-4 group-hover:text-neutral-300 transition-all duration-500 delay-75">
                        {work.opinion}
                      </p>
                    </div>
                  </div>

                  {/* Right Content */}
                  <div className="flex items-center z-10 relative">
                    <div className="w-16 h-16 rounded-full border border-neutral-800 flex items-center justify-center group-hover:bg-red-600 group-hover:border-red-600 transition-all duration-500">
                      <ArrowRight className="text-white transform group-hover:-rotate-45 group-hover:scale-110 transition-transform duration-500" size={24} />
                    </div>
                  </div>

                  {/* Hover Floating Image Preview */}
                  <div className="absolute right-[15%] top-1/2 -translate-y-1/2 w-[350px] object-cover rounded-xl overflow-hidden opacity-0 scale-95 origin-center group-hover:opacity-100 group-hover:scale-100 group-hover:-translate-x-10 transition-all duration-700 cubic-bezier(0.16, 1, 0.3, 1) z-0 pointer-events-none shadow-2xl">
                    <img 
                      src={work.img}
                      alt={work.title}
                      className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
                    />
                  </div>
                </div>

                {/* 📱 MOBILE CARD (Stacked Premium Layout) */}
                <div className="lg:hidden flex flex-col bg-[#0a0a0a] rounded-2xl shadow-xl overflow-hidden my-6 border border-neutral-900 group">
                  <div className="relative w-full h-64 overflow-hidden">
                    <img 
                      src={work.img} 
                      alt={work.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    />
                    <div className="absolute top-4 left-4 bg-red-600 text-white font-bold px-4 py-1.5 rounded-full text-sm tracking-widest">
                      {num}
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                  </div>
                  <div className="p-6 space-y-4">
                    <p className="text-xs text-red-500 uppercase tracking-widest font-bold">
                      {work.category}
                    </p>
                    <h3 className="text-2xl font-extrabold font-[t2] text-white">
                      {work.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed pb-4 border-b border-neutral-800">
                      {work.opinion}
                    </p>
                    <button className="flex items-center gap-3 text-white font-bold text-xs tracking-widest uppercase hover:text-red-500 transition-colors pt-2">
                       DISCOVER MORE <ArrowRight size={14} className="text-red-500" />
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Workcards;