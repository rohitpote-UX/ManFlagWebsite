import React, { useEffect, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const footerImages = [
  { src: "/Images/D2.jpeg", label: "MANFLAG" },
  { src: "/Images/hero-white-gym-1.jpg", label: "STUDIO" },
  { src: "/Images/editorial-strength-coach.jpg", label: "COACHING" },
  { src: "/Images/D3.jpeg", label: "DISCIPLINE" },
  { src: "/Images/hero-white-gym-2.jpg", label: "STRENGTH" },
  { src: "/Images/editorial-gym-floor.jpg", label: "ARENA" },
];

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
  const sigBoxRef = useRef(null);
  const hoverPreviewRef = useRef(null);
  const [sigHovered, setSigHovered] = useState(false);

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

    const box = sigBoxRef.current;
    const preview = hoverPreviewRef.current;
    let onMove;
    if (box && preview) {
      const xTo = gsap.quickTo(preview, "x", { duration: 0.45, ease: "power3.out" });
      const yTo = gsap.quickTo(preview, "y", { duration: 0.45, ease: "power3.out" });
      onMove = (e) => {
        const rect = box.getBoundingClientRect();
        xTo(e.clientX - rect.left - 90);
        yTo(e.clientY - rect.top - 110);
      };
      box.addEventListener("mousemove", onMove);
    }

    return () => {
      ctx.revert();
      if (box && onMove) box.removeEventListener("mousemove", onMove);
    };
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

        {/* ANIMATED GYM PHOTO MARQUEE STRIP */}
        <div className="footer-bottom w-full overflow-hidden border-b border-white/10 py-6 bg-[#050505]">
          <div className="flex whitespace-nowrap animate-marquee gap-4 items-center">
            {[...footerImages, ...footerImages].map((img, i) => (
              <div
                key={i}
                className="relative w-44 sm:w-52 h-28 sm:h-32 shrink-0 rounded-xl overflow-hidden border border-white/12 group/img"
              >
                <img
                  src={img.src}
                  alt={img.label}
                  loading="lazy"
                  className="w-full h-full object-cover object-top grayscale group-hover/img:grayscale-0 group-hover/img:scale-110 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                <span className="absolute bottom-2 left-3 text-[9px] font-mono tracking-[0.25em] text-white/75 group-hover/img:text-red-500 transition-colors">
                  {img.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* HUGE INTERACTIVE TYPOGRAPHY WITH FLOATING PORTRAIT PREVIEW */}
        <div
          ref={sigBoxRef}
          onMouseEnter={() => setSigHovered(true)}
          onMouseLeave={() => setSigHovered(false)}
          className="footer-bottom w-full overflow-hidden relative py-12 md:py-16 px-6 md:px-12 group cursor-default"
        >
          {/* SUBTLE RED RADIAL GLOW */}
          <div
            className={`absolute inset-0 pointer-events-none transition-opacity duration-700 ${
              sigHovered ? "opacity-100" : "opacity-0"
            }`}
            style={{
              background:
                "radial-gradient(circle at 50% 50%, rgba(193,18,31,0.18) 0%, transparent 70%)",
            }}
          />

          {/* CURSOR-FOLLOWING FOUNDER PORTRAIT */}
          <div
            ref={hoverPreviewRef}
            className={`hidden md:block absolute top-0 left-0 w-[180px] h-[220px] rounded-2xl overflow-hidden border-2 border-red-600/70 shadow-[0_20px_60px_rgba(220,38,38,0.35)] pointer-events-none z-20 transition-all duration-300 ${
              sigHovered ? "opacity-100 scale-100 rotate-2" : "opacity-0 scale-75 -rotate-6"
            }`}
          >
            <img
              src="/Images/D2.jpeg"
              alt="Ganesh Waske"
              className="w-full h-full object-cover object-top"
            />
          </div>

          <p className="relative z-10 text-[11px] font-mono uppercase tracking-[0.32em] text-red-600/80 group-hover:text-red-500 transition-colors duration-500 mb-3">
            THANK YOU FOR VISITING · HOVER TO PREVIEW
          </p>
          <h1 className="relative z-10 text-[11.5vw] lg:text-[10.5vw] text-center leading-none font-extrabold tracking-tight text-white/15 group-hover:text-white/35 transition-colors duration-700 whitespace-nowrap">
            GANESH <span className="text-red-600/25 group-hover:text-red-600/65 transition-colors duration-700">WASKE</span>
          </h1>
        </div>

        {/* BOTTOM COPYRIGHT & BACK TO TOP BAR */}
        <div className="border-t border-white/10 px-6 md:px-12 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono tracking-[0.24em] uppercase text-white/45">
          <span>© 2026 MANFLAG FITNESS · KUSUR / KARAD</span>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-2 text-white/65 hover:text-red-500 transition-colors cursor-pointer"
          >
            <span>BACK TO TOP</span>
            <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
}
