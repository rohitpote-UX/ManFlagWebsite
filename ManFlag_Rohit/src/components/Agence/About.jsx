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

      <div className="max-w-[1400px] mx-auto pt-4 px-0">

        {/* TOP STACK CARDS (20vh) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 min-h-[20vh] border border-[#1a1a1a]">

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
        <div className="grid grid-cols-1 lg:grid-cols-2 border border-t-0 border-[#1a1a1a]">

          {/* OWNER STORY */}
          <div className="stack-item col-span-1 lg:col-span-2 p-6 md:p-10 lg:p-12 border border-[#1a1a1a] flex items-end min-h-[50vh] lg:min-h-[70vh] relative z-50">

            <h1
              ref={paragraphRef}
              className="text-[6vw] sm:text-[34px] lg:text-[42px] leading-[1.3] lg:leading-[1.1] font-bold uppercase w-full lg:w-[45vw] break-words"
            >
              {`WHAT STARTED AS ONE MAN'S PASSION FOR FITNESS IN A SMALL
      TOWN HAS NOW BECOME A COMMUNITY OF PEOPLE CHASING
      STRENGTH AND DISCIPLINE EVERY DAY. FROM EARLY MORNING
      WORKOUTS TO BUILDING A GYM THAT INSPIRES HUNDREDS,
      THIS JOURNEY IS BUILT ON HARD WORK, DEDICATION,
      AND THE BELIEF THAT EVERY PERSON CAN TRANSFORM
      THEIR BODY AND MIND.
    `
                .split(" ")
                .map((word, i) => (
                  <span key={i} className="text-[#2a2a2a] mr-2">
                    {word}
                  </span>
                ))}
            </h1>

          </div>

          {/* IMAGE */}
          <div className="stack-item">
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

    </section>
  );
};

export default About;