import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { X } from "lucide-react";

const Navone = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const navRef = useRef(null);
  const logoRef = useRef(null);
  const menuRef = useRef([]);
  const arrowRef = useRef([]);
  const btnRef = useRef(null);

  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileMenuRef = useRef(null);
  const mobileLinksRef = useRef([]);

  // TOGGLE MOBILE MENU WITH GSAP
  const toggleMobileMenu = () => {
    setMobileOpen(!mobileOpen);

    if (!mobileOpen) {
      // Open Menu Animation
      gsap.to(mobileMenuRef.current, {
        top: "0",
        duration: 0.8,
        ease: "power4.inOut",
      });
      gsap.fromTo(
        mobileLinksRef.current,
        { y: 80, rotate: 10, opacity: 0 },
        {
          y: 0,
          rotate: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "power4.out",
          delay: 0.4,
        }
      );
    } else {
      // Close Menu Animation
      gsap.to(mobileMenuRef.current, {
        top: "-100vh",
        duration: 0.8,
        ease: "power4.inOut",
      });
    }
  };

  const handleMouseMove = (e) => {
    const btn = btnRef.current;
    const rect = btn.getBoundingClientRect();

    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(btn, {
      x: x * 0.2,
      y: y * 0.2,
      duration: 0.4,
      ease: "power3.out",
    });
  };

  const handleMouseLeave = () => {
    gsap.to(btnRef.current, {
      x: 0,
      y: 0,
      duration: 0.4,
      ease: "power3.out",
    });
  };

  // NAV MENU HOVER
  const handleMenuEnter = (i) => {
    gsap.to(menuRef.current[i], {
      x: 8,
      duration: 0.3,
      ease: "power3.out",
    });

    gsap.to(arrowRef.current[i], {
      x: 0,
      opacity: 1,
      duration: 0.3,
      ease: "power3.out",
    });
  };

  const handleMenuLeave = (i) => {
    gsap.to(menuRef.current[i], {
      x: 0,
      duration: 0.3,
      ease: "power3.out",
    });

    gsap.to(arrowRef.current[i], {
      x: -10,
      opacity: 0,
      duration: 0.3,
      ease: "power3.out",
    });
  };

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.2 });

    tl.fromTo(
      navRef.current,
      { y: -80, opacity: 0, filter: "blur(10px)" },
      {
        y: 0,
        opacity: 1,
        filter: "blur(0px)",
        duration: 1,
        ease: "expo.out",
      }
    )
      .fromTo(
        logoRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
        "-=0.7"
      )
      .fromTo(
        menuRef.current,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 0.6,
          ease: "power3.out",
        },
        "-=0.6"
      )
      .fromTo(
        btnRef.current,
        { scale: 0.8, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.6,
          ease: "back.out(1.7)",
        },
        "-=0.4"
      );
  }, []);

  const menuItems = [
    { name: "HOME", path: "/" },
    { name: "ABOUT", path: "/about" },
    { name: "WORKS", path: "/works" },
    { name: "GALLERY", path: "/Gallery" },
    { name: "CONTACT", path: "/contact" },
  ];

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
      <nav
        ref={navRef}
        className="fixed top-0 left-0 w-full h-[72px] md:h-[88px] z-40
        flex items-center justify-between
        px-5 sm:px-8 md:px-12 lg:px-16
        border-b border-white/10
        bg-black/45 backdrop-blur-2xl"
      >
        {/* LOGO */}
        <Link to="/" ref={logoRef} className="flex items-center gap-3 cursor-pointer">
          <div className="w-8 h-8 md:w-10 md:h-10 bg-white rounded-full overflow-hidden border border-red-600">
            <img src="/Images/GYM2.png" alt="ManFlag Logo" className="w-full h-full object-cover" />
          </div>

          <span className="text-sm md:text-lg font-semibold tracking-[0.22em] font-[t3] text-white">
            <span className="text-red-600">MAN</span>FLAG
          </span>
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-8 lg:gap-12 text-xs lg:text-sm tracking-[0.2em] text-white/75">
          {menuItems.map((item, i) => {
            const isActive = location.pathname.toLowerCase() === item.path.toLowerCase();
            return (
              <Link
                to={item.path}
                key={i}
                onMouseEnter={() => handleMenuEnter(i)}
                onMouseLeave={() => handleMenuLeave(i)}
                className={`relative flex items-center gap-2 cursor-pointer group transition-colors ${
                  isActive ? "text-white font-semibold" : "hover:text-white"
                }`}
              >
                <span ref={(el) => (menuRef.current[i] = el)}>
                  {item.name}
                </span>

                <span
                  ref={(el) => (arrowRef.current[i] = el)}
                  className="opacity-0 -translate-x-2 text-red-500"
                >
                  →
                </span>

                <span
                  className={`absolute left-0 -bottom-2 h-[1px] bg-red-600 transition-all duration-300 ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </div>

        {/* CTA */}
        <button
          ref={btnRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onClick={scrollToBookCall}
          className="hidden md:flex text-xs tracking-[0.2em] font-semibold
          items-center gap-3 text-white cursor-pointer
          border border-white/25 rounded-full
          px-5 lg:px-6 py-2.5
          hover:border-red-600 hover:bg-red-600
          transition-all duration-300"
        >
          BOOK A CALL →
        </button>

        {/* MOBILE MENU BUTTON (HAMBURGER / CLOSE) */}
        <button
          onClick={toggleMobileMenu}
          className="md:hidden flex items-center justify-center w-10 h-10 z-[60] relative"
        >
          {/* HAMBURGER (Visible when closed) */}
          <div
            className={`flex flex-col items-center justify-center gap-[6px] absolute transition-all duration-500 ${
              mobileOpen ? "opacity-0 rotate-90 scale-50" : "opacity-100 rotate-0 scale-100"
            }`}
          >
            <span className="block w-6 h-[2px] bg-white transition-all duration-300 ease-in-out" />
            <span className="block w-6 h-[2px] bg-white transition-all duration-300 ease-in-out" />
          </div>

          {/* CLOSE ICON (Visible when open) */}
          <div
            className={`absolute transition-all duration-500 flex items-center justify-center ${
              mobileOpen ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-50"
            }`}
          >
            <X size={28} className="text-white" />
          </div>
        </button>
      </nav>

      {/* MOBILE MENU FULLSCREEN (GSAP ANIMATED) */}
      <div
        ref={mobileMenuRef}
        className="fixed top-[-100vh] left-0 w-full h-[100vh] bg-[#0a0a0a] flex flex-col items-center justify-center gap-6 pb-20 text-white tracking-widest md:hidden z-50 will-change-transform"
      >
        {menuItems.map((item, i) => (
          <div key={i} className="overflow-hidden py-1">
            <Link
              to={item.path}
              onClick={toggleMobileMenu}
              ref={(el) => (mobileLinksRef.current[i] = el)}
              className="block text-[12vw] font-[Casta2] cursor-pointer hover:text-red-600 transition-colors uppercase leading-none opacity-0 origin-left transform"
            >
              {item.name}
            </Link>
          </div>
        ))}

        <div className="overflow-hidden mt-8">
          <button
            onClick={() => {
              toggleMobileMenu();
              scrollToBookCall();
            }}
            ref={(el) => (mobileLinksRef.current[menuItems.length] = el)}
            className="border border-white/20 px-8 py-4 text-sm hover:bg-white hover:text-black transition-all duration-300 opacity-0"
          >
            BOOK A CALL →
          </button>
        </div>
      </div>
    </>
  );
};

export default Navone;