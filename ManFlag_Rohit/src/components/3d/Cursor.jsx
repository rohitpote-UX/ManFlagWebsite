import { useEffect, useRef } from "react";
import gsap from "gsap";

const Cursor = () => {
  const ringRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    const xRing = gsap.quickTo(ring, "x", { duration: 0.35, ease: "power3.out" });
    const yRing = gsap.quickTo(ring, "y", { duration: 0.35, ease: "power3.out" });
    const xDot = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power3.out" });
    const yDot = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power3.out" });

    const handleMove = (e) => {
      xRing(e.clientX);
      yRing(e.clientY);
      xDot(e.clientX);
      yDot(e.clientY);
    };

    const handleOver = (e) => {
      const target = e.target.closest("a, button, [role='button'], input, textarea");
      if (target) {
        gsap.to(ring, { scale: 2.2, borderColor: "#dc2626", duration: 0.25, ease: "power2.out" });
        gsap.to(dot, { scale: 0, duration: 0.2 });
      }
    };

    const handleOut = (e) => {
      const target = e.target.closest("a, button, [role='button'], input, textarea");
      if (target) {
        gsap.to(ring, { scale: 1, borderColor: "rgba(255,255,255,0.6)", duration: 0.25, ease: "power2.out" });
        gsap.to(dot, { scale: 1, duration: 0.2 });
      }
    };

    window.addEventListener("mousemove", handleMove);
    document.addEventListener("mouseover", handleOver);
    document.addEventListener("mouseout", handleOut);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseover", handleOver);
      document.removeEventListener("mouseout", handleOut);
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        className="hidden md:block fixed top-0 left-0 w-7 h-7 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none z-[9999] border border-white/60 mix-blend-difference"
      />
      <div
        ref={dotRef}
        className="hidden md:block fixed top-0 left-0 w-1.5 h-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none z-[9999] bg-red-600"
      />
    </>
  );
};

export default Cursor;
