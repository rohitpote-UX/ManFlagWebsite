import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Navone from "./Nav/Navone";
import HeadTag from "./HeadTag";
import D2 from "../../../public/Images/D2.jpeg";
import { Play } from "lucide-react";

const HomeLanding = () => {
  const cardsRef = useRef([]);
  const containerRef = useRef(null);
  const desktopImageRef = useRef(null);

  // MOBILE ANIMATION STATES & REFS
  const [isPlaying, setIsPlaying] = useState(false);
  const mobileStackRef = useRef([]);
  const mobileVideoRef = useRef(null);
  const badgeRef = useRef(null);

  const stackImages = [
    "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop", // Card 1 (Bottom)
    "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1470&auto=format&fit=crop", // Card 2 (Middle)
    D2 // Card 3 (Top - Original)
  ];

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 });

    tl.fromTo(
      cardsRef.current,
      {
        y: -800,
        opacity: 0,
        rotate: -10,
        scale: 0.9
      },
      {
        y: 0,
        opacity: 1,
        rotate: (i) => [-8, -2, 6][i],
        scale: 1,
        duration: 1.1,
        ease: "power4.out",
        stagger: 0.15
      }
    ).to(
      cardsRef.current,
      {
        x: (i) => [-40, 0, 40][i],
        rotate: (i) => [-6, 0, 8][i],
        duration: 0.9,
        ease: "power3.out"
      },
      "-=0.5"
    );

    gsap.to(cardsRef.current, {
      y: "+=15",
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      stagger: 0.2
    });

    // Subtle float for Desktop Hero Image
    if (desktopImageRef.current) {
      gsap.to(desktopImageRef.current, {
        y: "-=20",
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    }

  }, []);

  // MOBILE STACK ANIMATION LOGIC
  useEffect(() => {
    if (!mobileStackRef.current.length) return;

    if (isPlaying) {
      // 1. Hide Badge
      gsap.to(badgeRef.current, { scale: 0, opacity: 0, duration: 0.3, ease: "back.in(1.7)" });

      // 2. Animate Stack Images Out
      gsap.to(mobileStackRef.current, {
        y: (i) => -30 - (i * 20),
        x: (i) => [-60, 60, 0][i],
        rotate: (i) => [-12, 12, 0][i],
        scale: (i) => 0.85 + (i * 0.05),
        opacity: 0,
        stagger: 0.1,
        duration: 0.7,
        ease: "power3.inOut"
      });

      // 3. Show Video and Play it
      gsap.fromTo(mobileVideoRef.current, 
        { scale: 0.8, opacity: 0, y: 50, display: "none" },
        { display: "block", scale: 1, opacity: 1, y: 0, duration: 0.7, ease: "back.out(1.4)", delay: 0.4 }
      );

      const videoEl = mobileVideoRef.current.querySelector('video');
      if (videoEl) videoEl.play();

    } else {
      // REVERSE BACK TO ORIGINAL
      gsap.to(mobileVideoRef.current, { 
        scale: 0.8, opacity: 0, y: 50, duration: 0.4, ease: "power3.in",
        onComplete: () => {
          gsap.set(mobileVideoRef.current, { display: "none" });
        }
      });

      gsap.to(mobileStackRef.current, {
        y: 0,
        x: 0,
        rotate: 0,
        scale: 1,
        opacity: 1,
        stagger: -0.1,
        duration: 0.7,
        ease: "power3.out",
        delay: 0.3
      });

      gsap.to(badgeRef.current, { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.7)", delay: 0.6 });

      const videoEl = mobileVideoRef.current.querySelector('video');
      if (videoEl) videoEl.pause();
    }
  }, [isPlaying]);

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-screen h-screen overflow-hidden bg-black text-white"
    >

      {/* BACKGROUND GRADIENT */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 72% 48%, #C1121F 0%, #6a0008 38%, #000000 76%)"
        }}
      />

      {/* GRID */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="w-full h-full grid grid-cols-2 md:grid-cols-4 grid-rows-4">
          {[...Array(16)].map((_, i) => (
            <div key={i} className="border border-white/5 md:border-white/10" />
          ))}
        </div>
      </div>

      {/* DESKTOP IMAGE */}
      <div
        className="absolute right-[5%] lg:right-[7%] top-[16%] z-10 hidden md:block"
        ref={desktopImageRef}
      >
        <div className="relative w-[52vw] lg:w-[42vw] h-[64vh] lg:h-[76vh] rounded-2xl overflow-hidden border border-white/15 shadow-[0_30px_90px_rgba(193,18,31,0.3)] group">
          <img
            src={D2}
            alt="ManFlag Fitness Training"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 brightness-95"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none" />
          <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-[11px] tracking-[0.25em] uppercase text-white/80">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-600 inline-block" />
              EST. 2018
            </span>
            <span>KUSUR / KARAD</span>
          </div>
        </div>
      </div>

      {/* MOBILE IMAGE / VIDEO STACK ANIMATION */}
      <div className="md:hidden absolute bottom-6 left-1/2 -translate-x-1/2 z-30 px-4 w-full flex justify-center h-[35vh]">
        <div className="relative w-full max-w-[420px] h-full perspective-1000">
          
          {/* THE IMAGE STACK */}
          {stackImages.map((src, i) => (
             <img
               key={i}
               ref={el => mobileStackRef.current[i] = el}
               src={src}
               alt={`gym-stack-${i}`}
               className="absolute top-0 left-0 w-full h-full object-cover rounded-xl shadow-[0_10px_40px_rgba(193,18,31,0.2)]"
               style={{ zIndex: i + 1 }}
             />
          ))}

          {/* THE VIDEO CONTAINER (Hidden by default) */}
          <div 
             ref={mobileVideoRef}
             className="absolute top-0 left-0 w-full h-full rounded-xl overflow-hidden shadow-2xl z-20 bg-black hidden border border-red-900/40"
             onClick={() => setIsPlaying(false)}
          >
             <video 
               className="w-full h-full object-cover opacity-80"
               src="https://videos.pexels.com/video-files/3255275/3255275-uhd_2560_1440_25fps.mp4"
               loop
               muted
               playsInline
             />
             {/* GRADIENT OVERLAY & CLOSE PROMPT */}
             <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
             <div className="absolute bottom-4 left-0 w-full flex justify-center pointer-events-none">
                <span className="text-white text-[10px] tracking-widest bg-black/60 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20">
                  TAP VIDEO TO CLOSE
                </span>
             </div>
          </div>

          {/* PREMIUM MICRO-INTERACTION (FLOATING BADGE) */}
          <div 
            ref={badgeRef}
            onClick={() => setIsPlaying(true)}
            className="absolute -bottom-4 -right-2 bg-black/60 backdrop-blur-md border border-white/10 rounded-full px-5 py-3 flex items-center gap-3 shadow-xl z-30 cursor-pointer hover:bg-black/80 transition-colors"
          >
             <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center pointer-events-none">
                <Play size={14} className="text-white ml-0.5" fill="currentColor" />
             </div>
             <div className="flex flex-col pointer-events-none">
               <span className="text-[10px] text-white/60 tracking-widest leading-none">WATCH</span>
               <span className="text-xs font-bold text-white tracking-wider leading-tight w-max">THE FILM</span>
             </div>
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div className="relative z-20">
        <Navone />
        <HeadTag />
      </div>

    </section>
  );
};

export default HomeLanding;