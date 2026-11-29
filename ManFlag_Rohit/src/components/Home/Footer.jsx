import React, { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const navLinks = [
  { num: "01", label: "HOME", path: "/" },
  { num: "02", label: "ABOUT", path: "/about" },
  { num: "03", label: "WORKS", path: "/works" },
  { num: "04", label: "GALLERY", path: "/Gallery" },
  { num: "05", label: "CONTACT", path: "/contact" },
];

const socials = ["INSTAGRAM", "YOUTUBE", "FACEBOOK", "LINKEDIN", "WHATSAPP"];

export default function Footer() {
  const footerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".footer-col", {
        y: 35,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 85%",
        },
      });

      gsap.from(".footer-bottom", {
        y: 25,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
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
    <footer
      ref={footerRef}
      className="w-full bg-[#080808] text-white border-t border-white/10 relative overflow-hidden font-sans"
    >
      {/* GRID CONTAINER */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-b border-white/10">
        {/* LEFT BRAND */}
        <div className="footer-col p-8 md:p-10 border-b md:border-b-0 lg:border-r border-white/10 flex flex-col justify-between gap-8">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 rounded-full overflow-hidden border border-red-600/80 bg-black">
                <img
                  src="/Images/GYM2.png"
                  alt="ManFlag Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <h2 className="font-extrabold text-lg tracking-[0.2em] uppercase">
                <span className="text-red-600">MAN</span>FLAG
              </h2>
            </div>

            <p className="text-sm text-white/55 leading-relaxed max-w-[260px]">
              Empowering strength, discipline, and real body transformations
              since 2018.
            </p>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono tracking-[0.24em] uppercase text-white/45 pt-4 border-t border-white/10">
            <span className="text-red-500 font-semibold">EST. 2018</span>
            <span>KUSUR / KARAD</span>
          </div>
        </div>

        {/* NAVIGATION */}
        <div className="footer-col border-b md:border-b-0 lg:border-r border-white/10 flex flex-col justify-center">
          {navLinks.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="group flex items-center justify-between px-8 md:px-10 py-4 border-b last:border-b-0 border-white/10 hover:bg-white/[0.03] transition-colors duration-300 cursor-pointer"
            >
              <span className="flex items-center gap-3 text-xs tracking-[0.22em] text-white/75 group-hover:text-white group-hover:translate-x-1.5 transition-all duration-300">
                <span className="text-[10px] font-mono text-red-500">
                  [{item.num}]
                </span>
                {item.label}
              </span>
              <ArrowUpRight
                size={15}
                className="text-white/40 group-hover:text-red-500 group-hover:rotate-45 transition-all duration-300"
              />
            </Link>
          ))}
        </div>

        {/* SOCIAL */}
        <div className="footer-col p-8 md:p-10 border-b md:border-b-0 lg:border-r border-white/10 flex flex-col justify-between">
          <div>
            <p className="text-[10px] font-mono text-white/45 mb-6 tracking-[0.26em] uppercase">
              CONNECT &amp; FOLLOW
            </p>

            <div className="flex flex-col gap-3.5 text-xs tracking-[0.22em] text-white/70">
              {socials.map((social, i) => (
                <a
                  key={i}
                  href="#book-call"
                  className="cursor-pointer hover:text-red-500 hover:translate-x-1.5 transition-all duration-300 w-max"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT STUDIO CREDIT */}
        <div className="footer-col p-8 md:p-10 flex flex-col justify-between gap-10">
          <div>
            <p className="text-[10px] font-mono text-white/45 mb-4 tracking-[0.26em] uppercase">
              PHILOSOPHY
            </p>
            <p className="text-sm text-white/60 leading-relaxed max-w-[260px]">
              Built on consistency, discipline, and measurable results for
              every athlete and beginner.
            </p>
          </div>

          <div className="text-[11px] text-white/45 flex items-center gap-3 pt-4 border-t border-white/10">
            <div className="w-7 h-7 rounded-full bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
              <span className="text-red-500 text-[8px] font-extrabold">
                VARS
              </span>
            </div>
            <span className="leading-snug">
              Designed &amp; Crafted by{" "}
              <span className="text-white/80 font-medium">
                Rohit Pote &amp; VARSTACK Studio
              </span>
            </span>
          </div>
        </div>
      </div>

      <div className="footer-bottom-trigger">
        {/* BOOK CALL BANNER ROW */}
        <Link
          to="/BookCall"
          className="footer-bottom group flex justify-between items-center border-b border-white/10 px-8 md:px-12 py-8 hover:bg-red-600 transition-colors duration-500 cursor-pointer"
        >
          <div className="flex items-center gap-4">
            <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-red-500 group-hover:text-white/80 transition-colors">
              [ READY TO START ]
            </span>
            <span className="tracking-[0.24em] text-sm md:text-base font-bold text-white group-hover:translate-x-2 transition-transform duration-300">
              BOOK A FITNESS CALL
            </span>
          </div>
          <span className="w-10 h-10 rounded-full border border-white/20 group-hover:border-white group-hover:bg-white group-hover:text-red-600 flex items-center justify-center transition-all duration-300 group-hover:rotate-45">
            <ArrowUpRight size={18} />
          </span>
        </Link>

        {/* HUGE TYPOGRAPHY */}
        <div className="footer-bottom w-full overflow-hidden relative py-10 md:py-12 px-6 md:px-12 group cursor-default">
          <p className="text-[11px] font-mono uppercase tracking-[0.32em] text-red-600/70 group-hover:text-red-500 transition-colors duration-700 mb-2">
            Thank you for visiting
          </p>
          <h1 className="text-[11.5vw] lg:text-[10.5vw] text-center leading-none font-extrabold tracking-tight text-white/10 group-hover:text-white/25 transition-colors duration-700 whitespace-nowrap">
            GANESH WASKE
          </h1>
        </div>
      </div>
    </footer>
  );
}
