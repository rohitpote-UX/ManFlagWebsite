import React, { useEffect, useRef, useState } from 'react';
import { ArrowDownRight } from 'lucide-react';
import gsap from 'gsap';
import Workcards from './Workcards';

const WorkTag = () => {
  const containerRef = useRef(null);
  const imageRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    // GSAP quickSetters for high performance cursor tracking
    const xTo = gsap.quickTo(imageRef.current, "x", { duration: 0.5, ease: "power3" });
    const yTo = gsap.quickTo(imageRef.current, "y", { duration: 0.5, ease: "power3" });

    const handleMouseMove = (e) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        // Calculate offset from the container's center
        xTo(e.clientX - rect.left - 150); // 150 is half the image width to center it on cursor
        yTo(e.clientY - rect.top - 200);  // 200 is half the image height
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
    }

    return () => {
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, []);

  return (
    <div className='relative w-full p-10 bg-black overflow-hidden'>
      
      {/* TEXT CONTAINER WITH HOVER TRACKING */}
      <div 
        ref={containerRef}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className='relative z-10 w-full mb-16 py-10 cursor-none'
      >
        <h1 className='text-[8vw] text-white font-[t] leading-[10vh] md:leading-[16vh] tracking-wider text-center relative z-20 pointer-events-none'>
          <span className='text-red-600/80'>Transforming </span>
          Bodies. Rebuilding
          <span className='text-red-600/80 transition-all duration-300'> Confidence.</span> 
        </h1>

        {/* FLOATING HOVER IMAGE */}
        <div 
          ref={imageRef}
          className={`absolute top-0 left-0 w-[300px] h-[400px] rounded-2xl overflow-hidden pointer-events-none z-10 
                     transition-all duration-500 ease-out origin-center block
                     ${isHovered ? 'opacity-100 scale-100 rotate-2' : 'opacity-0 scale-50 -rotate-6'}`}
          style={{ willChange: 'transform, opacity' }}
        >
          <img 
            src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1470&auto=format&fit=crop" 
            alt="Transforming Bodies" 
            className="w-full h-full object-cover grayscale blur-[2px] hover:blur-none hover:grayscale-0 transition-all duration-700" 
          />
          <div className="absolute inset-0 bg-red-600/20 mix-blend-overlay"></div>
        </div>
      </div>

      <Workcards/>
    </div>
  )
}

export default WorkTag