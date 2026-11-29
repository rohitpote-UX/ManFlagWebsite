import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowUpRight, X } from "lucide-react";

const menuItems = [
  { num: "01", name: "HOME", path: "/" },
  { num: "02", name: "ABOUT", path: "/about" },
  { num: "03", name: "WORKS", path: "/works" },
  { num: "04", name: "GALLERY", path: "/Gallery" },
  { num: "05", name: "CONTACT", path: "/contact" },
];

const Navone = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const navRef = useRef(null);
  const btnRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const mobileLinksRef = useRef([]);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        navRef.current,
        { y: -40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: "expo.out", delay: 0.15 }
      );
    }, navRef);
    return () => ctx.revert();
  }, []);

  const toggleMobileMenu = () => {
    const next = !mobileOpen;
    setMobileOpen(next);

    if (next) {
      gsap.to(mobileMenuRef.current, {
        yPercent: 100,
        duration: 0.75,
        ease: "power4.inOut",
      });
      gsap.fromTo(
        mobileLinksRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: "power4.out",
          delay: 0.3,
        }
      );
    } else {
      gsap.to(mobileMenuRef.current, {
        yPercent: 0,
        duration: 0.7,
        ease: "power4.inOut",
      });
    }
  };

  const handleMagneticMove = (e) => {
    const btn = btnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    gsap.to(btn, { x: x * 0.22, y: y * 0.22, duration: 0.35, ease: "power3.out" });
  };

  const handleMagneticLeave = () => {
    gsap.to(btnRef.current, { x: 0, y: 0, duration: 0.45, ease: "elastic.out(1, 0.5)" });
  };

  const scrollToBookCall = () => {
    const section = document.getElementById("book-call");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/BookCall");
    }
  };

  return (
    <>
      <header
        ref={navRef}
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
          scrolled
            ? "py-3 md:py-4 px-4 sm:px-8 md:px-12 lg:px-16"
            : "py-4 md:py-6 px-4 sm:px-8 md:px-12 lg:px-16"
        }`}
      >
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-4">
          {/* LEFT: BRAND + LIVE STATUS */}
          <Link
            to="/"
            className="flex items-center gap-3 bg-[#0a0a0a]/80 backdrop-blur-xl border border-white/12 rounded-full pl-2 pr-4 py-1.5 hover:border-white/25 transition-colors cursor-pointer"
          >
            <div className="w-8 h-8 rounded-full overflow-hidden border border-red-600/80 shrink-0 bg-black">
              <img
                src="/Images/GYM2.png"
                alt="ManFlag Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex items-center gap-2.5">
              <span className="text-xs sm:text-sm font-extrabold tracking-[0.22em] text-white font-sans">
                <span className="text-red-600">MAN</span>FLAG
              </span>
              <span className="hidden xl:inline-flex items-center gap-1.5 text-[9px] tracking-[0.2em] uppercase text-white/50 border-l border-white/15 pl-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />
                EST. 2018
              </span>
            </div>
          </Link>

          {/* CENTER: AWWWARDS FLOATING PILL NAVIGATION */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-1 bg-[#0a0a0a]/85 backdrop-blur-2xl border border-white/12 rounded-full p-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.55)]"
          >
            {menuItems.map((item) => {
              const isActive =
                location.pathname.toLowerCase() === item.path.toLowerCase();

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`group relative px-4 lg:px-5 py-2 rounded-full text-[11px] tracking-[0.18em] font-medium transition-all duration-300 flex items-center gap-2 ${
                    isActive
                      ? "bg-red-600 text-white shadow-[0_0_20px_rgba(220,38,38,0.45)]"
                      : "text-white/70 hover:text-white hover:bg-white/[0.06]"
                  }`}
                >
                  <span
                    className={`text-[9px] font-mono transition-colors ${
                      isActive ? "text-white/85" : "text-red-500/75 group-hover:text-red-500"
                    }`}
                  >
                    {item.num}
                  </span>

                  {/* DUAL-LAYER KINETIC TEXT ROLL */}
                  <span className="relative overflow-hidden h-[15px] leading-[15px] inline-block">
                    <span className="block transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:-translate-y-full">
                      {item.name}
                    </span>
                    <span
                      aria-hidden="true"
                      className="block transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:-translate-y-full"
                    >
                      {item.name}
                    </span>
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* RIGHT: MAGNETIC CTA */}
          <div className="flex items-center gap-3">
            <button
              ref={btnRef}
              onMouseMove={handleMagneticMove}
              onMouseLeave={handleMagneticLeave}
              onClick={scrollToBookCall}
              className="hidden md:flex items-center gap-3 bg-white text-black hover:bg-red-600 hover:text-white rounded-full pl-5 pr-2 py-1.5 text-[11px] font-bold tracking-[0.18em] uppercase transition-colors duration-300 shadow-[0_8px_30px_rgba(0,0,0,0.4)] group cursor-pointer"
            >
              <span>BOOK A CALL</span>
              <span className="w-7 h-7 rounded-full bg-black text-white group-hover:bg-white group-hover:text-red-600 flex items-center justify-center transition-all duration-300 group-hover:rotate-45">
                <ArrowUpRight size={14} />
              </span>
            </button>

            {/* MOBILE MENU TOGGLE */}
            <button
              onClick={toggleMobileMenu}
              aria-label="Toggle navigation menu"
              className="md:hidden flex items-center gap-2.5 bg-[#0a0a0a]/85 backdrop-blur-xl border border-white/15 rounded-full px-4 py-2 text-[11px] tracking-[0.2em] uppercase text-white z-[60] relative cursor-pointer"
            >
              <span>{mobileOpen ? "CLOSE" : "MENU"}</span>
              {mobileOpen ? (
                <X size={15} className="text-red-500" />
              ) : (
                <span className="flex flex-col gap-[3px]">
                  <span className="block w-4 h-[1.5px] bg-white" />
                  <span className="block w-2.5 h-[1.5px] bg-red-600 ml-auto" />
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE FULLSCREEN AWWWARDS MENU */}
      <div
        ref={mobileMenuRef}
        className="fixed -top-[100vh] left-0 w-full h-[100vh] bg-[#070707] flex flex-col justify-between px-6 pt-28 pb-10 text-white md:hidden z-50 will-change-transform border-b border-white/10"
      >
        <div className="flex flex-col gap-3">
          {menuItems.map((item, i) => {
            const isActive =
              location.pathname.toLowerCase() === item.path.toLowerCase();
            return (
              <div
                key={item.path}
                className="overflow-hidden border-b border-white/10 pb-3"
              >
                <Link
                  to={item.path}
                  onClick={toggleMobileMenu}
                  ref={(el) => (mobileLinksRef.current[i] = el)}
                  className={`flex items-baseline justify-between cursor-pointer transition-colors ${
                    isActive ? "text-red-600" : "text-white hover:text-red-500"
                  }`}
                >
                  <span className="text-[11vw] font-[Casta2] uppercase leading-none">
                    {item.name}
                  </span>
                  <span className="text-xs font-mono tracking-widest text-white/45">
                    [{item.num}]
                  </span>
                </Link>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col gap-6">
          <button
            onClick={() => {
              toggleMobileMenu();
              scrollToBookCall();
            }}
            ref={(el) => (mobileLinksRef.current[menuItems.length] = el)}
            className="w-full flex items-center justify-between bg-red-600 text-white rounded-full px-6 py-4 text-xs font-bold tracking-[0.22em] uppercase"
          >
            <span>BOOK A FITNESS CALL</span>
            <ArrowUpRight size={18} />
          </button>

          <div className="flex items-center justify-between text-[10px] tracking-[0.22em] uppercase text-white/45">
            <span>MANFLAG FITNESS</span>
            <span>KUSUR / KARAD, INDIA</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navone;
