import { useEffect, useRef } from "react";
import gsap from "gsap";

const Cursor = () => {
  const cursorRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;

    // FOLLOW MOUSE
    window.addEventListener("mousemove", (e) => {
      gsap.to(cursor, {
        x: e.clientX - 15,
        y: e.clientY - 15,
        duration: 0.2,
        ease: "power3.out",
      });
    });

    // HOVER ON TEXT → SCALE UP
    const hoverTargets = document.querySelectorAll(
      "h1, h2, p, span, button"
    );

    hoverTargets.forEach((el) => {
      el.addEventListener("mouseenter", () => {
        gsap.to(cursor, {
          scale: 3,
          duration: 0.3,
          ease: "power3.out",
        });
      });

      el.addEventListener("mouseleave", () => {
        gsap.to(cursor, {
          scale: 1,
          duration: 0.3,
          ease: "power3.out",
        });
      });
    });
  }, []);

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 w-[100px] h-[100px]
      rounded-full pointer-events-none z-[9999]
      border border-[#C1121F] bg-red-500 mix-blend-difference"
    />
  );
};

export default Cursor;
