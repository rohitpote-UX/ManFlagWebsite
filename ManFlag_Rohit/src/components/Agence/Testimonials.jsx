import React, { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const clientStories = [
  {
    name: "Alex Morgan",
    title: "Founder, RedShift",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
    tag: "IDENTIFICATION",
    quote:
      "Joining this gym was the best decision for my health journey. The trainers push me to limits I never thought I’d reach!",
  },
  {
    name: "Priya Verma",
    title: "Fitness Enthusiast",
    image: "https://images.unsplash.com/photo-1607746882042-944635dfe10e",
    tag: "IDENTIFICATION",
    quote:
      "Great atmosphere and expert coaching. I’ve transformed my body and confidence. Highly recommended!",
  },
  {
    name: "Rohan Patel",
    title: "Bodybuilding Competitor",
    image: "https://images.unsplash.com/photo-1598970434795-0c54fe7c0642",
    tag: "IDENTIFICATION",
    quote:
      "The best gym I’ve trained at! The community here motivates you every single day.",
  },
  {
    name: "Sara Khan",
    title: "Personal Trainer",
    image: "https://images.unsplash.com/photo-1610878180933-f5be139786df",
    tag: "IDENTIFICATION",
    quote:
      "I love working here! The team keeps me motivated and helps me push beyond my limits.",
  },
];

const Testimonial = () => {

  const [currentIndex, setCurrentIndex] = useState(0);
  const videoRef = useRef(null);   
  const containerRef = useRef(null);
  const blockRef = useRef(null);

  const currentStory = clientStories[currentIndex];

  const handleNext = () => {
    // Elegant fade out/in effect when switching stories
    gsap.to(blockRef.current, {
      opacity: 0,
      y: 10,
      duration: 0.2,
      ease: "power2.in",
      onComplete: () => {
        setCurrentIndex((prev) => (prev + 1) % clientStories.length);
        gsap.to(blockRef.current, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" });
      }
    });
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".test-anim",
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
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
    <section ref={containerRef} className="w-full bg-black text-white border-t border-red-900 overflow-hidden">

      {/* TITLE ROW */}
      <div className="border-b border-white/10 px-6 md:px-12 lg:px-16 py-14 lg:py-20 grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
        <div className="md:col-span-7 test-anim">
          <p className="text-[11px] uppercase tracking-[0.28em] text-red-500 font-semibold mb-3">
            [ 05 ] — CLIENT VOICES
          </p>
          <h1 className="text-[12vw] sm:text-[9vw] md:text-[5rem] lg:text-[6rem] font-extrabold leading-none font-[j]">
            Testimonials
          </h1>
        </div>

        <div className="md:col-span-5 flex md:justify-end test-anim">
          <p className="text-xs sm:text-sm tracking-[0.22em] text-white/60 uppercase max-w-md font-[m1] border-t pt-4 border-red-600/60 leading-relaxed">
            Transforming Aspirations Into Achievements · Turning Vision Into
            Reality · Building Strength Through Dedication
          </p>
        </div>
      </div>

      {/* MAIN GRID */}
      <div ref={blockRef} className="grid grid-cols-1 md:grid-cols-4 border-b border-white/10 test-anim">

        {/* IMAGE */}
        <div className="border-b md:border-b-0 md:border-r border-white/10 p-6 md:p-8 group overflow-hidden">
          <div className="relative overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
            <img
              src={currentStory.image}
              alt={currentStory.name}
              loading="lazy"
              className="w-full h-[420px] object-cover grayscale transition-transform duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0"
            />
            {/* GRADIENT OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />

            <div className="absolute top-4 left-4 text-[10px] font-mono text-white tracking-[0.22em] bg-red-600 px-3 py-1 rounded-full shadow-md font-bold">
              {currentStory.tag}
            </div>

            <div className="absolute bottom-6 left-6 z-10">
              <p className="text-lg font-bold tracking-wide drop-shadow-md">{currentStory.name}</p>
              <p className="text-xs text-red-400 uppercase tracking-widest font-semibold mt-0.5">{currentStory.title}</p>
            </div>
          </div>
        </div>

        {/* QUOTE */}
        <div className="col-span-1 md:col-span-2 border-b md:border-b-0 md:border-r border-white/10 p-8 md:p-12 lg:p-14 flex flex-col justify-between group">
          <h2 className="text-2xl md:text-3xl lg:text-4xl leading-snug md:leading-tight font-semibold max-w-2xl font-[M2] tracking-wide relative pl-6 transform transition-transform duration-500 group-hover:translate-x-1">
            <span className="text-red-600 text-6xl absolute -top-5 -left-1 opacity-50 font-serif select-none">"</span>
            {currentStory.quote}
          </h2>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mt-12 gap-6 sm:gap-0 pt-6 border-t border-white/10">
            <div className="flex items-center gap-2.5">
              {clientStories.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`text-xs font-mono tracking-widest px-3 py-1.5 rounded-full border transition-all cursor-pointer ${
                    idx === currentIndex
                      ? "border-red-600 bg-red-600 text-white font-bold"
                      : "border-white/15 text-white/45 hover:border-white/40 hover:text-white"
                  }`}
                >
                  {String(idx + 1).padStart(2, "0")}
                </button>
              ))}
            </div>

            <button
              onClick={handleNext}
              className="border border-red-600 rounded-full px-7 py-3 text-xs tracking-[0.2em] font-bold hover:bg-red-600 hover:scale-105 hover:text-white transition-all duration-300 hover:shadow-[0_0_20px_rgba(220,38,38,0.4)] cursor-pointer"
            >
              NEXT STORY →
            </button>
          </div>
        </div>

        {/* VISUAL ACCENT */}
        <div className="hidden md:flex items-center justify-center p-8 group">
          <div className="w-full h-[420px] border border-white/12 flex items-center justify-center overflow-hidden rounded-2xl shadow-lg relative">

            <video
              ref={videoRef}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 opacity-80 group-hover:opacity-100"
              src="/Images/9-16.mp4"
              autoPlay
              loop
              muted
              playsInline
              onMouseEnter={() => videoRef.current.pause()}
              onMouseLeave={() => videoRef.current.play()}
            />
            
            {/* Play overlay */}
            <div className="absolute inset-0 bg-red-600/10 mix-blend-overlay pointer-events-none group-hover:bg-transparent transition-colors duration-500"></div>

          </div>
        </div>

      </div>

    </section>
  );
};

export default Testimonial;