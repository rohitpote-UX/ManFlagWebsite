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
      className="relative w-full min-h-screen bg-black text-white px-6 md:px-10 lg:px-20 py-12 lg:py-14"
    >
      {/* BACKGROUND GRADIENT */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-900/20 via-black to-black pointer-events-none" />

      {/* HEADER */}
      <div className="relative flex justify-between items-start">
        <h1 className="text-[17vw] lg:text-[14vw] leading-none font-extrabold tracking-tight text-white/80 font-[t2] transition-transform duration-700 hover:scale-[1.02] origin-left cursor-default">
          <span className="text-red-600/60 transition-colors duration-500 hover:text-red-600 cursor-default">MY</span>STORY
        </h1>

        <ArrowDownRight
          size={80}
          className="text-red-600 mt-6 hidden md:block hover:rotate-[-45deg] transition-transform duration-500 cursor-pointer"
        />
      </div>

      {/* META INFO */}
      <div className="story-fade relative mt-8 lg:mt-10 flex justify-between text-[10px] md:text-xs uppercase tracking-widest text-white/60 border-b border-white/10 pb-4 gap-2 text-center md:text-left">
        <span className="hover:text-red-500 transition-colors cursor-pointer">Ganesh Waske</span>
        <span className="hidden sm:inline hover:text-white transition-colors cursor-default">Gym Owner / Personal Trainer</span>
        <span className="sm:hidden hover:text-white transition-colors cursor-default">Gym Owner</span>
        <span className="hover:text-white transition-colors cursor-default">Kolewadi, India</span>
      </div>

      {/* CONTENT */}
      <div className="relative grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-20 mt-12 lg:mt-20 font-[m1]">
        {/* LEFT */}
        <p className="text-xl leading-relaxed text-white/80">
          {textSplit(
            "Driven by discipline and passion for fitness, I transformed my own journey of strength and self-belief into a profession. For me, training is not just about lifting weights — it is about building confidence, consistency, and character. Every session is a step toward unlocking hidden potential and creating a stronger mindset."
          )}
        </p>

        {/* RIGHT */}
        <div className="space-y-10">
          <p className="text-sm leading-relaxed text-white/60 hover:text-white/80 transition-colors duration-500">
            {textSplit(
              "I believe true fitness is a balance of physical strength, mental resilience, and lifestyle discipline. Using modern training methods, functional workouts, and personalized programs, I help individuals reshape their bodies and redefine their limits. My coaching philosophy is rooted in real results, sustainable growth, and long-term transformation."
            )}
          </p>

          <p className="text-sm leading-relaxed text-white/60 hover:text-white/80 transition-colors duration-500">
            {textSplit(
              "From beginners to advanced athletes, my mission is to create an environment where effort meets purpose. Every transformation story inspires me to push harder, coach better, and lead by example — because fitness is not a destination, it is a way of life."
            )}
          </p>

          {/* ICON ROW */}
          <div className="story-fade flex items-center gap-6 pt-6 text-red-600/60 group cursor-default">
            <Dumbbell size={28} className="group-hover:text-red-600 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300" />
            {/* <Flame size={26} /> */}
            <span className="text-xs uppercase tracking-widest text-white/50 group-hover:text-white transition-colors duration-300">
              Strength · Discipline · Consistency
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
