import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, Dumbbell } from "lucide-react";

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
  const chapterRefs = useRef([]);
  const [activeChapter, setActiveChapter] = useState(0);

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
          { scale: 1.18, yPercent: -6 },
          {
            scale: 1,
            yPercent: 6,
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
            start: "top 75%",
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
      className="relative w-full bg-black text-white px-6 md:px-12 lg:px-16 py-24 lg:py-32 overflow-x-clip"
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
        <div className="story-fade mt-10 lg:mt-14 relative w-full h-[240px] sm:h-[320px] lg:h-[400px] rounded-2xl overflow-hidden border border-white/10">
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

        {/* INTERACTIVE SCROLL-DRIVEN CHAPTERS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mt-16 lg:mt-24 items-start">
          {/* LEFT STICKY CHAPTER TRACKER */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 space-y-8">
            <div className="flex items-baseline gap-4">
              <span className="text-6xl lg:text-8xl font-extrabold font-[M1] text-red-600 leading-none transition-all duration-300">
                {chapters[activeChapter].num}
              </span>
              <div className="flex flex-col">
                <span className="text-[10px] tracking-[0.28em] uppercase text-white/45 font-mono">
                  CHAPTER / 03
                </span>
                <span className="text-lg lg:text-xl font-bold tracking-wide text-white mt-1">
                  {chapters[activeChapter].title}
                </span>
              </div>
            </div>

            {/* CHAPTER PROGRESS PILLS */}
            <div className="flex flex-col gap-3 border-l border-white/10 pl-5">
              {chapters.map((ch, idx) => {
                const isActive = idx === activeChapter;
                return (
                  <button
                    key={ch.num}
                    type="button"
                    onClick={() =>
                      chapterRefs.current[idx]?.scrollIntoView({
                        behavior: "smooth",
                        block: "center",
                      })
                    }
                    className={`text-left flex items-center gap-3 text-xs tracking-[0.22em] uppercase transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "text-white font-semibold translate-x-2"
                        : "text-white/40 hover:text-white/75"
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full transition-colors ${
                        isActive ? "bg-red-600" : "bg-white/20"
                      }`}
                    />
                    <span>
                      {ch.num} — {ch.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="hidden lg:flex items-center gap-3 pt-4 text-red-600/80">
              <Dumbbell size={20} />
              <span className="text-[11px] uppercase tracking-[0.24em] text-white/50">
                Scroll to read the journey
              </span>
            </div>
          </div>

          {/* RIGHT SCROLLING CHAPTER NARRATIVES */}
          <div className="lg:col-span-7 flex flex-col divide-y divide-white/10">
            {chapters.map((ch, idx) => (
              <article
                key={ch.num}
                ref={(el) => (chapterRefs.current[idx] = el)}
                className="py-10 first:pt-0 last:pb-4"
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="text-[11px] font-mono tracking-[0.25em] uppercase text-red-500">
                    [{ch.num}] — {ch.label}
                  </span>
                  <span className="text-[10px] tracking-[0.22em] uppercase text-white/35">
                    MANFLAG CHRONICLE
                  </span>
                </div>

                <p className="text-xl sm:text-2xl lg:text-[26px] leading-[1.45] font-medium tracking-tight">
                  {ch.text.split(" ").map((word, wIdx) => (
                    <span
                      key={wIdx}
                      className="story-word text-[#3a3a3a] mr-2 inline-block"
                    >
                      {word}
                    </span>
                  ))}
                </p>

                <p className="mt-6 text-[10px] tracking-[0.26em] uppercase text-white/45 font-mono">
                  {ch.highlight}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
