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

          {/* OWNER STORY */}
          <div className="stack-item p-8 sm:p-10 md:p-14 lg:p-16 border-b border-[#1a1a1a] flex flex-col justify-between gap-10 min-h-[45vh] lg:min-h-[55vh] relative z-10">
            <p className="text-xs tracking-[0.28em] uppercase text-red-500 font-semibold">
              • OUR ORIGIN &amp; MISSION
            </p>

            <h1
              ref={paragraphRef}
              className="text-2xl sm:text-3xl md:text-4xl lg:text-[44px] leading-[1.3] lg:leading-[1.2] font-bold uppercase max-w-5xl tracking-tight"
            >
              {`WHAT STARTED AS ONE MAN'S PASSION FOR FITNESS IN A SMALL
      TOWN HAS NOW BECOME A COMMUNITY OF PEOPLE CHASING
      STRENGTH AND DISCIPLINE EVERY DAY. FROM EARLY MORNING
      WORKOUTS TO BUILDING A GYM THAT INSPIRES HUNDREDS,
      THIS JOURNEY IS BUILT ON HARD WORK, DEDICATION,
      AND THE BELIEF THAT EVERY PERSON CAN TRANSFORM
      THEIR BODY AND MIND.
    `
                .split(/\s+/)
                .filter(Boolean)
                .map((word, i) => (
                  <span key={i} className="text-[#3a3a3a] mr-2.5 inline-block">
                    {word}
                  </span>
                ))}
            </h1>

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