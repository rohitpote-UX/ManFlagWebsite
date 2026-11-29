import React, { useEffect, useRef } from "react";
import { Medal } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const HeadTag = () => {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const descRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax effect for the massive MANFLAG text
      gsap.to(textRef.current, {
        y: 80,
        opacity: 0.15,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "center center",
          end: "bottom top",
          scrub: true,
        },
      });

      // Subtle parallax for description
      gsap.to(descRef.current, {
        y: 40,
        opacity: 0.2,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "center center",
          end: "bottom top",
          scrub: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full flex flex-col justify-center font-[M2]">

      {/* EYEBROW */}
      <p className="text-[10px] sm:text-xs tracking-[0.3em] uppercase text-white/70 mb-4 md:mb-6 font-sans font-medium flex items-center gap-2.5">
        <span className="w-2 h-2 rounded-full bg-red-600 inline-block" />
        ELITE STRENGTH &amp; TRANSFORMATION
      </p>

      {/* BIG TYPOGRAPHY */}
      <div ref={textRef} className="will-change-transform">
        <h1 className="text-[16vw] sm:text-[13vw] md:text-[7.2vw] lg:text-[6.8vw] leading-[0.88] font-extrabold text-white font-[t2] tracking-tight">
          <span className="text-red-600">MAN</span>FLAG
        </h1>

        <h2 className="text-[16vw] sm:text-[13vw] md:text-[7.2vw] lg:text-[6.8vw] leading-[0.88] font-extrabold font-[t2] text-white md:ml-[4vw] mt-1 md:mt-2 tracking-tight flex items-center gap-3">
          FIT<span className="text-red-600">NESS</span>
          <Medal className="w-[5vw] h-[5vw] md:hidden text-red-600 opacity-85" />
        </h2>
      </div>

      {/* DESCRIPTION & CTA */}
      <div
        ref={descRef}
        className="mt-6 md:mt-10 max-w-md text-[11px] sm:text-xs md:text-sm leading-relaxed text-white/75 tracking-wider font-sans will-change-transform"
      >
        <p className="border-l-2 border-red-600 pl-4">
          EMPOWERING FITNESS SINCE 2018. WE BUILD STRONGER BODIES AND CONFIDENT MINDS
          THROUGH DISCIPLINE, TRAINING AND CONSISTENCY.
        </p>
      </div>

    </div>
  );
};

export default HeadTag;