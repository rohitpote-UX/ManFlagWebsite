import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Navone from "./Nav/Navone";
import HeadTag from "./HeadTag";
import D2 from "../../../public/Images/D2.jpeg";
import { Play, X } from "lucide-react";

const HomeLanding = () => {
  const cardsRef = useRef([]);
  const containerRef = useRef(null);
  const desktopImageRef = useRef(null);
  const [reelOpen, setReelOpen] = useState(false);
  const [activeHeroIndex, setActiveHeroIndex] = useState(2);

  const heroDeck = [
    {
      src: "/Images/hero-white-gym-1.jpg",
      alt: "ManFlag Minimalist Gym Studio",
      tag: "STUDIO ARENA",
      isWhiteFrame: true,
    },
    {
      src: "/Images/hero-white-gym-2.jpg",
      alt: "ManFlag Strength Training",
      tag: "CHALK & IRON",
      isWhiteFrame: true,
    },
    {
      src: D2,
      alt: "ManFlag Fitness Training",
      tag: "KUSUR / KARAD",
      isWhiteFrame: false,
    },
  ];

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

    // Subtle float & mouse parallax for Desktop Hero Image
    if (desktopImageRef.current) {
      gsap.to(desktopImageRef.current, {
        y: "-=16",
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    }

    const container = containerRef.current;
    let handleMouseMove;
    if (container && desktopImageRef.current) {
      const xTo = gsap.quickTo(desktopImageRef.current, "x", { duration: 0.8, ease: "power3.out" });
      const rotYTo = gsap.quickTo(desktopImageRef.current, "rotationY", { duration: 0.8, ease: "power3.out" });
      handleMouseMove = (e) => {
        const nx = (e.clientX / window.innerWidth - 0.5) * 2;
        xTo(nx * -18);
        rotYTo(nx * 4);
      };
      container.addEventListener("mousemove", handleMouseMove);
    }

    return () => {
      if (container && handleMouseMove) {
        container.removeEventListener("mousemove", handleMouseMove);
      }
    };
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
            "radial-gradient(circle at 75% 45%, #C1121F 0%, #6a0008 36%, #000000 74%)"
        }}
      />

      {/* ARCHITECTURAL GRID */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="w-full h-full grid grid-cols-2 md:grid-cols-4 grid-rows-4">
          {[...Array(16)].map((_, i) => (
            <div key={i} className="border border-white/5 md:border-white/[0.07]" />
          ))}
        </div>
      </div>

      {/* NAVBAR */}
      <Navone />

      {/* DESKTOP 12-COLUMN AWWWARDS HERO */}
      <div className="relative z-20 hidden md:grid max-w-[1440px] mx-auto h-full pt-28 pb-16 px-8 md:px-12 lg:px-16 grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* LEFT 7 COLS: EDITORIAL TYPOGRAPHY */}
        <div className="col-span-7 flex flex-col justify-center">
          <HeadTag />
        </div>

        {/* RIGHT 5 COLS: INTERACTIVE LAYERED WHITE-FRAMED STACK + MAIN PORTRAIT */}
        <div className="col-span-5 flex items-center justify-end perspective-1000" ref={desktopImageRef}>
          <div className="relative w-full max-w-[440px] h-[60vh] lg:h-[68vh]">
            {heroDeck.map((card, idx) => {
              const isFront = idx === activeHeroIndex;
              // Determine left vs right back slot for the two non-front cards
              const otherIndices = heroDeck
                .map((_, i) => i)
                .filter((i) => i !== activeHeroIndex);
              const isBackLeft = idx === otherIndices[0];

              const positionClass = isFront
                ? "z-20 rotate-0 translate-x-0 translate-y-0 scale-100 opacity-100"
                : isBackLeft
                ? "z-10 -rotate-6 -translate-x-8 translate-y-3 scale-[0.95] hover:-rotate-9 hover:-translate-x-12 cursor-pointer"
                : "z-0 rotate-6 translate-x-8 -translate-y-2 scale-[0.95] hover:rotate-9 hover:translate-x-12 cursor-pointer";

              const frameClass = card.isWhiteFrame
                ? "p-1.5 bg-white/95 shadow-[0_25px_70px_rgba(0,0,0,0.65)]"
                : "border-2 border-white/25 bg-black shadow-[0_35px_100px_rgba(193,18,31,0.38)]";

              return (
                <div
                  key={card.alt}
                  onClick={() => {
                    if (!isFront) {
                      setActiveHeroIndex(idx);
                    } else {
                      setActiveHeroIndex((prev) => (prev + 1) % heroDeck.length);
                    }
                  }}
                  title={isFront ? "Click to cycle image" : "Click to bring to front"}
                  className={`absolute inset-0 rounded-2xl overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] ${positionClass} ${frameClass}`}
                >
                  <div
                    className={`relative w-full h-full overflow-hidden ${
                      card.isWhiteFrame ? "rounded-xl bg-white" : "bg-black"
                    }`}
                  >
                    <img
                      src={card.src}
                      alt={card.alt}
                      className={`w-full h-full object-cover object-top transition-transform duration-700 ${
                        isFront ? "hover:scale-105 brightness-95" : "brightness-95"
                      }`}
                    />
                    <div
                      className={`absolute inset-0 pointer-events-none ${
                        isFront
                          ? "bg-gradient-to-t from-black/85 via-black/15 to-transparent"
                          : "bg-black/10"
                      }`}
                    />

                    {/* FRONT CARD OVERLAYS */}
                    {isFront && (
                      <>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setReelOpen(true);
                          }}
                          className="absolute top-5 right-5 bg-black/65 hover:bg-red-600 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 flex items-center gap-2.5 text-[10px] tracking-[0.22em] uppercase text-white transition-all duration-300 cursor-pointer"
                        >
                          <Play size={12} fill="currentColor" />
                          <span>WATCH FILM</span>
                        </button>

                        <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                          <div className="flex items-center gap-4 bg-black/75 backdrop-blur-xl border border-white/15 rounded-xl px-4 py-2.5">
                            <div>
                              <p className="text-base lg:text-lg font-extrabold text-white leading-none font-[M1]">
                                500+
                              </p>
                              <p className="text-[8px] tracking-[0.2em] uppercase text-white/55 mt-1">
                                MEMBERS
                              </p>
                            </div>
                            <div className="w-[1px] h-6 bg-white/15" />
                            <div>
                              <p className="text-base lg:text-lg font-extrabold text-red-500 leading-none font-[M1]">
                                350+
                              </p>
                              <p className="text-[8px] tracking-[0.2em] uppercase text-white/55 mt-1">
                                TRANSFORMATIONS
                              </p>
                            </div>
                          </div>

                          <span className="text-[10px] tracking-[0.24em] uppercase text-white/85 pb-1">
                            {card.tag}
                          </span>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* DESKTOP HERO BOTTOM BAR */}
      <div className="hidden md:flex items-center justify-between absolute bottom-6 left-0 right-0 max-w-[1440px] mx-auto px-8 md:px-12 lg:px-16 z-20 pointer-events-none">
        <div className="flex items-center gap-3 text-[11px] tracking-[0.25em] text-white/70 font-sans">
          <span className="w-8 h-[1px] bg-red-600" />
          <span>CERTIFIED PRO EXPERT</span>
        </div>

        <div className="flex items-center gap-2 text-[10px] tracking-[0.32em] uppercase text-white/50 font-sans">
          <span>SCROLL TO EXPLORE</span>
          <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-ping" />
        </div>

        <div className="text-[11px] tracking-[0.25em] text-white/50 font-mono">
          [ 00 / HERO ]
        </div>
      </div>

      {/* MOBILE HERO TYPOGRAPHY */}
      <div className="relative z-20 md:hidden pt-20 px-5">
        <HeadTag />
      </div>

      {/* DESKTOP FILM REEL MODAL */}
      {reelOpen && (
        <div
          onClick={() => setReelOpen(false)}
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-xl flex items-center justify-center p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md aspect-[9/16] max-h-[85vh] rounded-2xl overflow-hidden border border-white/20 shadow-[0_0_80px_rgba(220,38,38,0.3)] bg-black"
          >
            <button
              onClick={() => setReelOpen(false)}
              aria-label="Close video"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/70 border border-white/20 flex items-center justify-center text-white hover:bg-red-600 transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>
            <video
              src="/Images/9-16.mp4"
              autoPlay
              loop
              muted
              playsInline
              controls
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      )}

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

    </section>
  );
};

export default HomeLanding;