import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, Dumbbell, Pause, Play } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const chapters = [
  {
    num: "01",
    label: "THE SPARK",
    title: "From Passion to Purpose",
    text: "Driven by discipline and passion for fitness, I transformed my own journey of strength and self-belief into a profession. For me, training is not just about lifting weights — it is about building confidence, consistency, and character. Every session is a step toward unlocking hidden potential and creating a stronger mindset.",
    highlight: "BUILDING CONFIDENCE · CONSISTENCY · CHARACTER",
  },
  {
    num: "02",
    label: "THE PHILOSOPHY",
    title: "Strength Meets Resilience",
    text: "I believe true fitness is a balance of physical strength, mental resilience, and lifestyle discipline. Using modern training methods, functional workouts, and personalized programs, I help individuals reshape their bodies and redefine their limits. My coaching philosophy is rooted in real results, sustainable growth, and long-term transformation.",
    highlight: "MODERN TRAINING · REAL RESULTS · LONGEVITY",
  },
  {
    num: "03",
    label: "THE MISSION",
    title: "Leading by Example",
    text: "From beginners to advanced athletes, my mission is to create an environment where effort meets purpose. Every transformation story inspires me to push harder, coach better, and lead by example — because fitness is not a destination, it is a way of life.",
    highlight: "STRENGTH · DISCIPLINE · CONSISTENCY",
  },
];

export default function Story() {
  const sectionRef = useRef(null);
  const bannerImgRef = useRef(null);
  const videoRef = useRef(null);
  const chapterRefs = useRef([]);
  const [activeChapter, setActiveChapter] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const toggleVideo = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play();
      setIsPaused(false);
    } else {
      vid.pause();
      setIsPaused(true);
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Header & Meta entrance
      gsap.fromTo(
        ".story-fade",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
          },
        }
      );

      // 2. Scrubbed cinematic parallax on the gym floor banner
      if (bannerImgRef.current) {
        gsap.fromTo(
          bannerImgRef.current,
          { scale: 1.15, yPercent: -5 },
          {
            scale: 1,
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: bannerImgRef.current.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      // 3. Per-chapter word-by-word illumination + active chapter tracking
      chapterRefs.current.forEach((el, idx) => {
        if (!el) return;

        const words = el.querySelectorAll(".story-word");
        gsap.to(words, {
          color: "#ffffff",
          stagger: 0.04,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            end: "bottom 55%",
            scrub: true,
          },
        });

        ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 55%",
          onEnter: () => setActiveChapter(idx),
          onEnterBack: () => setActiveChapter(idx),
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-black text-white px-6 md:px-12 lg:px-16 py-24 lg:py-32"
    >
      {/* BACKGROUND GRADIENT */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-900/20 via-black to-black pointer-events-none" />

      <div className="relative max-w-[1440px] mx-auto">
        <p className="story-fade text-[11px] uppercase tracking-[0.28em] text-red-500 font-semibold mb-4">
          [ 03 ] — THE FOUNDER&apos;S STORY
        </p>

        {/* HEADER */}
        <div className="flex justify-between items-start">
          <h1 className="story-fade text-[15vw] lg:text-[11vw] leading-none font-extrabold tracking-tight text-white/90 font-[t2] origin-left cursor-default">
            <span className="text-red-600">MY</span>STORY
          </h1>

          <ArrowDownRight
            size={68}
            className="story-fade text-red-600 mt-4 hidden md:block hover:rotate-[-45deg] transition-transform duration-500 cursor-pointer"
          />
        </div>

        {/* META INFO */}
        <div className="story-fade mt-8 lg:mt-10 flex flex-wrap justify-between items-center text-[11px] md:text-xs uppercase tracking-[0.22em] text-white/60 border-b border-white/10 pb-5 gap-3">
          <span className="hover:text-red-500 transition-colors cursor-pointer font-semibold text-white/85">
            Ganesh Waske
          </span>
          <span className="hidden sm:inline">Gym Owner / Personal Trainer</span>
          <span className="sm:hidden">Gym Owner</span>
          <span>Kolewadi, India</span>
        </div>

        {/* SCRUBBED PARALLAX BANNER */}
        <div className="story-fade mt-10 lg:mt-14 relative w-full h-[220px] sm:h-[300px] lg:h-[360px] rounded-2xl overflow-hidden border border-white/10">
          <img
            ref={bannerImgRef}
            src="/Images/editorial-gym-floor.jpg"
            alt="ManFlag Fitness Training Floor"
            loading="lazy"
            className="w-full h-full object-cover will-change-transform"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
          <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between text-[11px] tracking-[0.25em] uppercase text-white/85">
            <span>TRAINING FLOOR &amp; IRON</span>
            <span className="text-red-500 font-semibold">BUILT FOR RESULTS</span>
          </div>
        </div>

        {/* INTERACTIVE VIDEO + CHAPTER STORYTELLING GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 mt-14 lg:mt-20 items-start">
          {/* LEFT: STICKY FRAMED VIDEO REEL + CHAPTER TRACKER */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
            <div className="relative w-full h-[420px] sm:h-[480px] lg:h-[540px] rounded-2xl overflow-hidden border border-white/15 bg-[#0a0a0a] shadow-[0_30px_90px_rgba(193,18,31,0.22)] group">
              <video
                ref={videoRef}
                src="/Images/9-16.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/30 pointer-events-none" />

              {/* TOP BAR INSIDE VIDEO FRAME */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                <span className="text-[10px] font-mono tracking-[0.24em] uppercase bg-black/65 backdrop-blur-md border border-white/15 text-white/85 px-3 py-1.5 rounded-full">
                  [ {chapters[activeChapter].num} / 03 ] · {chapters[activeChapter].label}
                </span>

                <button
                  type="button"
                  onClick={toggleVideo}
                  aria-label={isPaused ? "Play video" : "Pause video"}
                  className="w-9 h-9 rounded-full bg-black/65 hover:bg-red-600 backdrop-blur-md border border-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
                >
                  {isPaused ? <Play size={14} fill="currentColor" /> : <Pause size={14} />}
                </button>
              </div>

              {/* BOTTOM CHAPTER CAPTION INSIDE VIDEO FRAME */}
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[10px] tracking-[0.25em] uppercase text-red-500 font-semibold">
                    MANFLAG FILM
                  </p>
                  <h3 className="text-xl lg:text-2xl font-bold text-white mt-0.5">
                    {chapters[activeChapter].title}
                  </h3>
                </div>
                <Dumbbell size={22} className="text-red-500/80 shrink-0 mb-1" />
              </div>
            </div>

            {/* CHAPTER SELECTOR PILLS BELOW VIDEO */}
            <div className="grid grid-cols-3 gap-2.5">
              {chapters.map((ch, idx) => {
                const isActive = idx === activeChapter;
                return (
                  <button
                    key={ch.num}
                    type="button"
                    onClick={() => {
                      setActiveChapter(idx);
                      chapterRefs.current[idx]?.scrollIntoView({
                        behavior: "smooth",
                        block: "center",
                      });
                    }}
                    className={`px-3 py-2.5 rounded-xl border text-left transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "border-red-600 bg-red-600/15 text-white"
                        : "border-white/10 bg-[#080808] text-white/50 hover:border-white/25 hover:text-white"
                    }`}
                  >
                    <span className="block text-[10px] font-mono text-red-500">
                      [{ch.num}]
                    </span>
                    <span className="block text-[10px] tracking-[0.16em] uppercase font-semibold mt-0.5 truncate">
                      {ch.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT: FRAMED SCROLL-ILLUMINATED CHAPTER CARDS */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {chapters.map((ch, idx) => {
              const isActive = idx === activeChapter;
              return (
                <article
                  key={ch.num}
                  ref={(el) => (chapterRefs.current[idx] = el)}
                  className={`p-7 sm:p-9 lg:p-10 rounded-2xl border transition-colors duration-500 ${
                    isActive
                      ? "border-red-600/45 bg-[#0b0b0b]"
                      : "border-white/10 bg-[#060606]"
                  }`}
                >
                  <div className="flex items-center justify-between mb-5 pb-4 border-b border-white/10">
                    <span className="text-[11px] font-mono tracking-[0.25em] uppercase text-red-500 font-semibold">
                      [{ch.num}] — {ch.label}
                    </span>
                    <span className="text-[10px] tracking-[0.22em] uppercase text-white/40">
                      {ch.title}
                    </span>
                  </div>

                  <p className="text-lg sm:text-xl lg:text-[23px] leading-[1.5] font-medium tracking-tight">
                    {ch.text.split(" ").map((word, wIdx) => (
                      <span
                        key={wIdx}
                        className="story-word text-[#555555] mr-2 inline-block"
                      >
                        {word}
                      </span>
                    ))}
                  </p>

                  <p className="mt-6 pt-4 border-t border-white/10 text-[10px] tracking-[0.26em] uppercase text-white/50 font-mono">
                    {ch.highlight}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
