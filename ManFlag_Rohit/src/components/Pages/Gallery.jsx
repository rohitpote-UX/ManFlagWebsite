import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navone from "../Home/Nav/Navone";
import Footer from "../Home/Footer";

// Direct imports to bypass Vite dynamic string path evaluation issues in standard templates
import img1 from "../../../public/Images/Transformation1.jpeg";
import img2 from "../../../public/Images/GYM3.jpeg";
import img3 from "../../../public/Images/Transformation2.jpeg";
import img4 from "../../../public/Images/GYM4.jpeg";
import img5 from "../../../public/Images/Transformation3.jpeg";
import img6 from "../../../public/Images/GYM5.jpeg";
import img7 from "../../../public/Images/Transformation4.jpeg";
import img8 from "../../../public/Images/D2.jpeg";
import img9 from "../../../public/Images/Transformation5.jpeg";
import img10 from "../../../public/Images/GYM6.jpeg";
import img11 from "../../../public/Images/Transformation6.jpeg";
import img12 from "../../../public/Images/GYM7.jpeg";
import img13 from "../../../public/Images/Transformation7.jpeg";
import img14 from "../../../public/Images/GYM8.jpeg";
import img15 from "../../../public/Images/Transformation8.jpeg";
import img16 from "../../../public/Images/editorial-gym-floor.jpg";
import img17 from "../../../public/Images/editorial-strength-coach.jpg";

gsap.registerPlugin(ScrollTrigger);

const galleryImages = [
  { src: img1, alt: "Transformation 1", label: "BODY TRANSFORMATION" },
  { src: img2, alt: "Gym Session 1", label: "GYM SESSION" },
  { src: img3, alt: "Transformation 2", label: "STRENGTH TRAINING" },
  { src: img4, alt: "Gym Session 2", label: "POWER TACTICS" },
  { src: img5, alt: "Transformation 3", label: "ENDURANCE" },
  { src: img6, alt: "Gym Session 3", label: "HIIT" },
  { src: img7, alt: "Transformation 4", label: "COACHING" },
  { src: img8, alt: "Gym Environment", label: "GYM ENVIRONMENT" },
  { src: img9, alt: "Transformation 5", label: "WEIGHT LIFTING" },
  { src: img10, alt: "Gym Session 5", label: "FITNESS GOALS" },
  { src: img11, alt: "Transformation 6", label: "RESULTS" },
  { src: img12, alt: "Gym Session 6", label: "COMMITMENT" },
  { src: img13, alt: "Transformation 7", label: "MUSCLE GAIN" },
  { src: img14, alt: "Gym Session 7", label: "PERSONAL TRAINING" },
  { src: img15, alt: "Transformation 8", label: "FAT LOSS" },
  { src: img16, alt: "ManFlag Training Floor", label: "TRAINING ARENA" },
  { src: img17, alt: "Strength Coaching", label: "STRENGTH COACHING" },
];

export default function Gallery() {
  const sectionRef = useRef(null);

  useEffect(() => {
    // Small delay ensures DOM paints the heights properly before ScrollTrigger calculates start/end positions
    const timeoutId = setTimeout(() => {
      const ctx = gsap.context(() => {
        // High-end Title Animation
        gsap.fromTo(".gallery-title", 
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.15,
            duration: 1.2,
            ease: "power4.out",
            scrollTrigger: {
              trigger: ".gallery-header",
              start: "top 90%",
            }
          }
        );

        // Premium Awwwards Staggered Image Reveal (Clip Path + Scale + Y shift)
        gsap.fromTo(".gallery-item", 
          { 
            opacity: 0, 
            y: 100,
            clipPath: "inset(20% 0% 20% 0%)",
          },
          {
            opacity: 1,
            y: 0,
            clipPath: "inset(0% 0% 0% 0%)",
            stagger: 0.1,
            duration: 1.4,
            ease: "power4.out",
            scrollTrigger: {
              trigger: ".gallery-grid",
              start: "top 85%",
            }
          }
        );

        // Inner Image scale parallax (zoom out slowly as it enters)
        gsap.fromTo(".gallery-image-inner",
          { scale: 1.4 },
          {
            scale: 1,
            stagger: 0.1,
            duration: 1.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".gallery-grid",
              start: "top 85%",
            }
          }
        );
      }, sectionRef);

      return () => ctx.revert();
    }, 100);

    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <>
      <Navone />
      <section ref={sectionRef} className="gallery-section w-full min-h-screen bg-white text-black px-6 md:px-12 lg:px-16 pt-32 pb-24 lg:pt-40 lg:pb-32 overflow-hidden font-sans">
      
      {/* HEADER SECTION */}
      <div className="gallery-header max-w-7xl mx-auto flex flex-col items-center text-center mb-20 lg:mb-32">
        <h2 className="gallery-title text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tighter uppercase text-black mb-8 leading-[0.9]">
          Our <br className="md:hidden" /><span className="text-red-600">Transformations</span>
        </h2>
        <p className="gallery-title max-w-2xl text-sm sm:text-lg text-gray-500 leading-relaxed font-medium">
          A showcase of dedication, discipline, and absolute results. Explore the journeys of those who pushed beyond their limits to redefine their strength.
        </p>
        <div className="gallery-title w-12 h-1 bg-red-600 mt-10 rounded-full" />
      </div>

      {/* GALLERY GRID */}
      <div className="gallery-grid max-w-[1700px] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6 md:gap-8">
        {galleryImages.map((img, index) => (
          <div 
            key={index} 
            className="gallery-item group relative overflow-hidden rounded-md cursor-pointer bg-[#f8f8f8] transform-gpu will-change-transform"
          >
            {/* Cinematic Portrait Ratio */}
            <div className="w-full relative aspect-[3/4] overflow-hidden rounded-md">
              <img 
                src={img.src} 
                alt={img.alt} 
                loading="lazy" 
                className="gallery-image-inner w-full h-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.08]" 
              />
              
              {/* Overlay Transition */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] flex items-end justify-center pb-8 opacity-0 group-hover:opacity-100">
                <div className="transform translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-[0.8s] ease-[cubic-bezier(0.19,1,0.22,1)] flex flex-col items-center delay-75">
                  <span className="text-white font-extrabold tracking-[0.2em] text-xs sm:text-sm uppercase text-center drop-shadow-lg">
                    {img.label}
                  </span>
                  <div className="w-6 h-[2px] bg-red-600 mt-3 transform origin-center scale-x-0 group-hover:scale-x-100 transition-transform duration-700 delay-150" />
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>

    </section>
    <Footer />
    </>
  );
}
