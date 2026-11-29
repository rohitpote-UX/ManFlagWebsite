import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, Dumbbell, Flame } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const textSplit = (text) =>
  text.split(" ").map((word, i) => (
    <span key={i} className="word inline-block overflow-hidden">
      <span className="inline-block translate-y-full">{word}&nbsp;</span>
    </span>
  ));

export default function Story() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Existing word stagger
      const words = sectionRef.current.querySelectorAll(".word span");
      gsap.to(words, {
        y: 0,
        stagger: 0.015,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });

      // New reveals for meta and icons
      gsap.fromTo(
        ".story-fade",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen bg-black text-white px-6 md:px-12 lg:px-16 py-24 lg:py-32"
    >
      {/* BACKGROUND GRADIENT */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-900/20 via-black to-black pointer-events-none" />

      <div className="relative max-w-[1440px] mx-auto">
        <p className="story-fade text-[11px] uppercase tracking-[0.28em] text-red-500 font-semibold mb-4">
          [ 03 ] — THE FOUNDER
        </p>
        {/* HEADER */}
        <div className="flex justify-between items-start">
          <h1 className="text-[16vw] lg:text-[12vw] leading-none font-extrabold tracking-tight text-white/85 font-[t2] transition-transform duration-700 hover:scale-[1.01] origin-left cursor-default">
            <span className="text-red-600/80 transition-colors duration-500 hover:text-red-600 cursor-default">MY</span>STORY
          </h1>

          <ArrowDownRight
            size={72}
            className="text-red-600 mt-4 hidden md:block hover:rotate-[-45deg] transition-transform duration-500 cursor-pointer"
          />
        </div>

        {/* META INFO */}
        <div className="story-fade mt-8 lg:mt-10 flex flex-wrap justify-between items-center text-[11px] md:text-xs uppercase tracking-[0.22em] text-white/60 border-b border-white/10 pb-5 gap-3">
          <span className="hover:text-red-500 transition-colors cursor-pointer font-semibold text-white/80">Ganesh Waske</span>
          <span className="hidden sm:inline hover:text-white transition-colors cursor-default">Gym Owner / Personal Trainer</span>
          <span className="sm:hidden hover:text-white transition-colors cursor-default">Gym Owner</span>
          <span className="hover:text-white transition-colors cursor-default">Kolewadi, India</span>
        </div>

        {/* EDITORIAL GYM FLOOR BANNER */}
        <div className="story-fade mt-10 lg:mt-14 relative w-full h-[220px] sm:h-[300px] lg:h-[380px] rounded-2xl overflow-hidden border border-white/10 group">
          <img
            src="/Images/editorial-gym-floor.jpg"
            alt="ManFlag Fitness Training Floor"
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none" />
          <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between text-[11px] tracking-[0.25em] uppercase text-white/80">
            <span>TRAINING FLOOR &amp; IRON</span>
            <span className="text-red-500 font-semibold">BUILT FOR RESULTS</span>
          </div>
        </div>

        {/* CONTENT */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-20 mt-14 lg:mt-20 font-[m1]">
          {/* LEFT */}
          <p className="text-xl lg:text-2xl leading-relaxed text-white/90">
            {textSplit(
              "Driven by discipline and passion for fitness, I transformed my own journey of strength and self-belief into a profession. For me, training is not just about lifting weights — it is about building confidence, consistency, and character. Every session is a step toward unlocking hidden potential and creating a stronger mindset."
            )}
          </p>

          {/* RIGHT */}
          <div className="space-y-8">
            <p className="text-base leading-relaxed text-white/70 hover:text-white/90 transition-colors duration-500">
              {textSplit(
                "I believe true fitness is a balance of physical strength, mental resilience, and lifestyle discipline. Using modern training methods, functional workouts, and personalized programs, I help individuals reshape their bodies and redefine their limits. My coaching philosophy is rooted in real results, sustainable growth, and long-term transformation."
              )}
            </p>

            <p className="text-base leading-relaxed text-white/70 hover:text-white/90 transition-colors duration-500">
              {textSplit(
                "From beginners to advanced athletes, my mission is to create an environment where effort meets purpose. Every transformation story inspires me to push harder, coach better, and lead by example — because fitness is not a destination, it is a way of life."
              )}
            </p>

            {/* ICON ROW */}
            <div className="story-fade flex items-center gap-4 pt-4 border-t border-white/10 text-red-600/80 group cursor-default">
              <Dumbbell size={24} className="group-hover:text-red-500 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300" />
              <span className="text-xs uppercase tracking-[0.22em] text-white/60 group-hover:text-white transition-colors duration-300">
                Strength · Discipline · Consistency
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
