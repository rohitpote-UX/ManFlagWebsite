import React, { useEffect, useRef } from "react";
import GridLines from "./GridLines";
import StatsCard from "./StatsCard";
import ImageCard from "./ImageCard";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const About = () => {

  const sectionRef = useRef(null);
  const paragraphRef = useRef(null);

  useEffect(() => {

    /* SHUTTER STACK ANIMATION (TOP → BOTTOM) */

    gsap.fromTo(
      ".stack-item",
      {
        y: -120,
        opacity: 0,
        clipPath: "inset(0% 0% 100% 0%)"
      },
      {
        y: 0,
        opacity: 1,
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 1.2,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%"
        }
      }
    );

    /* GLOWING PARAGRAPH TEXT */

    const words = paragraphRef.current.querySelectorAll("span");

    gsap.to(words, {
      color: "#ffffff",
      stagger: 0.06,
      ease: "power2.out",
      scrollTrigger: {
        trigger: paragraphRef.current,
        start: "top 75%",
        end: "top 30%",
        scrub: true
      }
    });

  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen bg-black text-white overflow-hidden"
    >

      {/* GRID BACKGROUND */}
      <GridLines />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-12 lg:px-16 py-20 lg:py-28 relative z-10">

        {/* EDITORIAL SECTION INDEX */}
        <div className="flex items-center justify-between text-[11px] tracking-[0.28em] uppercase text-white/50 pb-6 mb-2 border-b border-white/10">
          <span className="flex items-center gap-3">
            <span className="text-red-500 font-semibold">[ 01 ]</span>
            <span>THE FOUNDATION</span>
          </span>
          <span className="hidden sm:inline">KUSUR / KARAD — EST. 2018</span>
        </div>

        {/* TOP STACK CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#1a1a1a] rounded-t-2xl overflow-hidden">

          <div className="stack-item">
            <StatsCard
              title="LOCATION"
              text="KUSUR / KARAD, INDIA"
              image="https://images.unsplash.com/photo-1605296867304-46d5465a13f1"
            />
          </div>

          <div className="stack-item">
            <StatsCard
              title="SPECIALITY"
              text="STRENGTH TRAINING & BODY TRANSFORMATION"
              image="https://images.unsplash.com/photo-1517836357463-d25dfeac3438"
            />
          </div>

          <div className="stack-item">
            <StatsCard
              title="PHILOSOPHY"
              text="DISCIPLINE • CONSISTENCY • RESULTS"
              image="https://images.unsplash.com/photo-1599058917765-a780eda07a3e"
            />
          </div>

          <div className="stack-item">
            <StatsCard
              title="MEMBERS"
              text={
                <span className="text-red-500 text-4xl font-bold font-[M1]">
                  500+ MEMBERS
                </span>
              }
              image="https://images.unsplash.com/photo-1540497077202-7c8a3999166f"
            />
          </div>

        </div>

        {/* MAIN GRID */}
        <div className="border border-t-0 border-[#1a1a1a] rounded-b-2xl overflow-hidden">

          {/* OWNER STORY — AWWWARDS 12-COL EDITORIAL SPLIT */}
          <div className="stack-item p-8 sm:p-10 md:p-14 lg:p-16 border-b border-[#1a1a1a] relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              {/* LEFT 7 COLS: REFINED EDITORIAL MANIFESTO */}
              <div className="lg:col-span-7 flex flex-col justify-between gap-8">
                <p className="text-[11px] tracking-[0.28em] uppercase text-red-500 font-semibold flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-red-600 inline-block" />
                  OUR ORIGIN &amp; MISSION
                </p>

                <h2
                  ref={paragraphRef}
                  className="text-2xl sm:text-3xl lg:text-[36px] leading-[1.35] font-semibold tracking-tight max-w-2xl"
                >
                  {`What started as one man's passion for fitness in a small town has now become a community of people chasing strength and discipline every day. From early morning workouts to building a gym that inspires hundreds, this journey is built on hard work, dedication, and the belief that every person can transform their body and mind.`
                    .split(/\s+/)
                    .filter(Boolean)
                    .map((word, i) => (
                      <span key={i} className="text-[#4a4a4a] mr-2 inline-block">
                        {word}
                      </span>
                    ))}
                </h2>

                {/* SUB-VALUES ROW */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-white/10">
                  <div>
                    <p className="text-[10px] tracking-[0.25em] uppercase text-red-500 font-mono mb-1.5">
                      01 / DISCIPLINE
                    </p>
                    <p className="text-sm text-white/65 leading-relaxed">
                      Structured strength &amp; conditioning built around daily consistency.
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] tracking-[0.25em] uppercase text-red-500 font-mono mb-1.5">
                      02 / COMMUNITY
                    </p>
                    <p className="text-sm text-white/65 leading-relaxed">
                      Over 500 members pushing each other toward real transformation.
                    </p>
                  </div>
                </div>
              </div>

              {/* RIGHT 5 COLS: FRAMED EDITORIAL PHOTOGRAPH */}
              <div className="lg:col-span-5">
                <div className="relative aspect-[4/5] w-full max-w-[420px] mx-auto lg:ml-auto rounded-2xl overflow-hidden border border-white/12 bg-[#0a0a0a] group shadow-2xl">
                  <img
                    src="/Images/editorial-strength-coach.jpg"
                    alt="Ganesh Waske — ManFlag Founder"
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent pointer-events-none" />
                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                    <div>
                      <p className="text-[10px] tracking-[0.25em] uppercase text-red-500 font-semibold">
                        FOUNDER &amp; HEAD COACH
                      </p>
                      <p className="text-lg font-bold tracking-wide text-white mt-0.5">
                        Ganesh Waske
                      </p>
                    </div>
                    <span className="text-[10px] font-mono tracking-widest text-white/60">
                      EST. 2018
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* BOTTOM 3-COLUMN ROW (NO EMPTY CELL) */}
          <div className="grid grid-cols-1 md:grid-cols-3">
            {/* IMAGE */}
            <div className="stack-item border-b md:border-b-0 md:border-r border-[#1a1a1a]">
              <ImageCard />
            </div>

            {/* STATS */}
            <div className="stack-item">
              <StatsCard
                title="TRANSFORMATIONS"
                number={350}
                image="https://images.unsplash.com/photo-1534438327276-14e5300c3a48"
              />
            </div>

            <div className="stack-item">
              <StatsCard
                title="YEARS OF EXPERIENCE"
                number={7}
                image="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b"
              />
            </div>
          </div>

        </div>

      </div>

    </section>
  );
};

export default About;