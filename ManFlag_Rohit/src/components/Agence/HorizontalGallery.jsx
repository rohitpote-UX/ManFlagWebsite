import { useEffect, useRef } from "react";
import gsap from "gsap";

const HorizontalGallery = () => {

  const wrap = useRef();

  useEffect(() => {

    gsap.to(wrap.current, {
      xPercent: -50,
      repeat: -1,
      duration: 20,
      ease: "none"
    });

  }, []);

  const images = [
    "https://images.unsplash.com/photo-1517836357463-d25dfeac3438",
    "https://images.unsplash.com/photo-1599058917765-a780eda07a3e",
    "https://images.unsplash.com/photo-1605296867304-46d5465a13f1",
  ];

  return (
    <div className="mt-20 overflow-hidden">

      <div
        ref={wrap}
        className="flex gap-6 w-max"
      >

        {[...images, ...images].map((src, i) => (
          <img
            key={i}
            src={src}
            className="w-[320px] h-[220px] object-cover grayscale hover:grayscale-0 transition"
            alt="gym"
          />
        ))}

      </div>

    </div>
  );
};

export default HorizontalGallery;