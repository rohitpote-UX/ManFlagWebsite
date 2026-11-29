import React, { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Staggered reveal for columns
      gsap.from(".footer-col", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 85%",
        },
      });

      // Reveal for Book A Call & Huge Typography
      gsap.from(".footer-bottom", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".footer-bottom-trigger",
          start: "top 90%",
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="w-full bg-[#0e0e0e] text-white border-t border-neutral-800 relative overflow-hidden h-full font-[Casta2]">

      {/* GRID CONTAINER */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-b border-neutral-800">

        {/* LEFT BRAND */}
        <div className="footer-col p-8 md:p-10 border-b md:border-b-0 lg:border-r border-neutral-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-white rounded-sm overflow-hidden">
                <img src="/Images/GYM2.png" alt="ManFlag" className="w-full h-full object-cover" />
              </div>
              <h2 className="font-semibold text-lg tracking-wide font-[M2]">
                <span className="text-red-600">Man</span>Flag
              </h2>
            </div>

            <p className="text-sm text-neutral-400 leading-relaxed max-w-[240px]">
              CRAFTING THOUGHTFUL DIGITAL EXPERIENCES BUILT ON CLARITY,
              PURPOSE, AND PRECISION.
            </p>

            <h2 className="font-[M1] text-red-600 mt-6 tracking-widest">EST. 2018</h2>
          </div>
        </div>

        {/* NAVIGATION */}
        <div className="footer-col border-b md:border-b-0 lg:border-r border-neutral-800">
          {[
            { label: "HOME", path: "/" },
            { label: "ABOUT", path: "/about" },
            { label: "WORKS", path: "/works" },
            { label: "GALLERY", path: "/Gallery" },
            { label: "CONTACT", path: "/contact" },
          ].map((item, i) => (
            <Link
              key={i}
              to={item.path}
              className="group flex items-center justify-between px-8 md:px-10 py-5 border-b border-neutral-800 hover:bg-[#151515] transition-colors duration-500 cursor-pointer"
            >
              <span className="text-sm tracking-[0.2em] group-hover:translate-x-2 group-hover:text-red-500 transition-all duration-300">{item.label}</span>
              <ArrowRight size={16} className="text-neutral-500 group-hover:text-red-500 group-hover:-rotate-45 transition-all duration-300" />
            </Link>
          ))}
        </div>

        {/* SOCIAL */}
        <div className="footer-col p-8 md:p-10 border-b md:border-b-0 lg:border-r border-neutral-800">
          <p className="text-xs text-neutral-500 mb-6 tracking-widest">
            FOLLOW ON
          </p>

          <div className="flex flex-col gap-4 text-sm tracking-widest text-neutral-300">
             {["TWITTER (X)", "INSTAGRAM", "FRAMER", "LINKEDIN", "DRIBBBLE"].map((social, i) => (
                <a key={i} className="cursor-pointer hover:text-red-500 hover:translate-x-2 transition-all duration-300 w-max origin-left">
                  {social}
                </a>
             ))}
          </div>
        </div>

        {/* RIGHT TEXT */}
        <div className="footer-col p-8 md:p-10 flex flex-col justify-between">
          <p className="text-sm text-neutral-400 leading-relaxed max-w-[260px]">
            CREATING EXPERIENCES THAT BALANCE AESTHETICS, USABILITY,
            AND INTENT.
          </p>

          <div className="text-xs text-neutral-500 flex items-center gap-2 mt-16">
            Designed & CREATED BY
            <div className="w-6 h-6 rounded-full bg-neutral-600 flex items-center justify-center">
              <h1 className="text-red-600 text-[8px] font-bold">VARS</h1>
            </div>
            <span className="hover:text-white transition-colors cursor-pointer">Rohit Pote & VARSTACK Studio</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom-trigger">
        {/* BOOK CALL ROW */}
        <Link to="/BookCall" className="footer-bottom group flex justify-between items-center border-b border-neutral-800 px-8 md:px-10 py-8 hover:bg-[#111] transition-colors duration-500 cursor-pointer">
          <span className="tracking-[0.25em] text-sm text-red-600 group-hover:text-red-500 group-hover:translate-x-2 transition-all duration-300 font-semibold">BOOK A CALL</span>
          <ArrowRight size={18} className="text-red-600 group-hover:translate-x-2 transition-transform duration-300" />
        </Link>

        {/* HUGE TYPOGRAPHY */}
        <div className="footer-bottom w-full overflow-hidden relative py-8 md:py-10 px-6 md:px-10 group cursor-default">
          <p className="text-xs md:text-sm uppercase tracking-[0.3em] text-red-600/60 group-hover:text-red-600 transition-colors duration-700 mb-2">
            Thank you
          </p>
          <h1 className="text-[12vw] lg:text-[11vw] text-center leading-none font-extrabold tracking-tight text-white/10 group-hover:text-white/25 transition-colors duration-700 whitespace-nowrap font-sans">
            GANESH WASKE
          </h1>
        </div>
      </div>
    </footer>
  );
}