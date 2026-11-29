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
      <div className="border-b border-red-900 px-6 md:px-10 py-10 grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-0">
        <div className="col-span-1 md:col-span-2 test-anim">
          <h1 className="text-[12vw] sm:text-[10vw] md:text-[6rem] font-extrabold leading-none font-[j]">
            Testimonials
          </h1>
        </div>

        <div className="col-span-1 md:col-span-2 flex items-start md:items-end md:justify-end test-anim">
          <p className="text-xs sm:text-sm md:text-md tracking-[0.2em] md:tracking-[0.35em] text-red-500 uppercase w-full md:w-[30vw] font-[m1] transition-all duration-300 hover:grayscale-0 border-t p-3 border-white">
            <span className="text-red-600/60 transition-colors duration-300 hover:text-red-600">Transforming Aspirations Into Achievements </span>
            <span className="text-red-600/70 transition-colors duration-300 hover:text-red-600">Turning Vision Into Reality </span>
            <span className="text-red-600/80 transition-colors duration-300 hover:text-red-600">Shaping Ideas Into Impact </span>
            <span className="text-red-600/90 transition-colors duration-300 hover:text-red-600">Building Strength Through Dedication </span>
          </p>
        </div>
      </div>

      {/* MAIN GRID */}
      <div ref={blockRef} className="grid grid-cols-1 md:grid-cols-4 border-b border-red-900 test-anim">

        {/* IMAGE */}
        <div className="border-b md:border-b-0 md:border-r border-red-900 p-6 md:p-8 group overflow-hidden">
          <div className="relative overflow-hidden rounded-lg shadow-2xl">
            <img
              src={currentStory.image}
              alt={currentStory.name}
              className="w-full h-[420px] object-cover grayscale transition-transform duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0"
            />
            {/* GRADIENT OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />

            <div className="absolute top-4 left-4 text-xs tracking-widest text-white tracking-[0.2em] bg-red-600 px-3 py-1 rounded-sm shadow-md font-bold">
              {currentStory.tag}
            </div>

            <div className="absolute bottom-6 left-6 z-10">
              <p className="text-lg font-bold tracking-wide drop-shadow-md">{currentStory.name}</p>
              <p className="text-xs text-red-400 uppercase tracking-widest font-semibold">{currentStory.title}</p>
            </div>
          </div>
        </div>

        {/* QUOTE */}
        <div className="col-span-1 md:col-span-2 border-b md:border-b-0 md:border-r border-red-900 p-8 md:p-12 flex flex-col justify-between group">
          <h2 className="text-2xl md:text-3xl lg:text-4xl leading-snug md:leading-tight font-semibold max-w-2xl font-[M2] tracking-wide relative transform transition-transform duration-500 group-hover:translate-x-2">
            <span className="text-red-600 text-6xl absolute -top-8 -left-4 opacity-40 font-serif">"</span>
            {currentStory.quote}
          </h2>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mt-12 gap-6 sm:gap-0">
            <p className="text-xs text-red-500 tracking-[0.2em] font-bold">
              VERIFIED TESTIMONIAL
            </p>

            <button
              onClick={handleNext}
              className="border border-red-600 px-8 py-3 text-xs tracking-widest font-bold hover:bg-red-600 hover:scale-105 hover:text-white transition-all duration-300 hover:shadow-[0_0_20px_rgba(220,38,38,0.4)]"
            >
              NEXT STORY →
            </button>
          </div>
        </div>

        {/* VISUAL ACCENT */}
        <div className="hidden md:flex items-center justify-center p-8 group">
          <div className="w-full h-[420px] border border-red-900 flex items-center justify-center overflow-hidden rounded-lg shadow-lg relative border-white/10">

            <video
              ref={videoRef}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 opacity-80 group-hover:opacity-100"
              src="../../../public/Images/9-16.mp4"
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

      {/* BOTTOM SPACING LIKE FOOTER */}
      <div className="h-16 border-b border-red-900 test-anim"></div>

    </section>
  );
};

export default Testimonial;