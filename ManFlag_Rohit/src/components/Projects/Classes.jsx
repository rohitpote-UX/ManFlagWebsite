import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronRight, Play } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function ClassesPage() {
  const heroRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header and Text timeline
      gsap.from(heroRef.current.children, {
        y: 60,
        opacity: 0,
        stagger: 0.15,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top 80%",
        },
      });

      // Grid items timeline
      if (gridRef.current) {
        gsap.from(".class-card", {
          y: 60,
          opacity: 0,
          scale: 0.95,
          stagger: 0.15,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 85%",
          },
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <main className="w-full min-h-screen bg-black text-white px-6 md:px-10 lg:px-16 py-10 lg:py-14">
      {/* TOP BAR */}
      <header className="flex items-center justify-between mb-16">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#C1121F] hover:scale-110 transition-transform duration-300 cursor-pointer" />
          <span className="text-sm tracking-wide cursor-pointer hover:text-red-500 transition-colors">ELITE GYM</span>
        </div>
        <nav className="hidden sm:flex gap-6 text-sm text-zinc-400">
          <span className="hover:text-white hover:-translate-y-1 transition-all duration-300 cursor-pointer">Classes</span>
          <span className="hover:text-white hover:-translate-y-1 transition-all duration-300 cursor-pointer">Trainers</span>
          <span className="hover:text-white hover:-translate-y-1 transition-all duration-300 cursor-pointer">Programs</span>
        </nav>
      </header>

      {/* HERO SECTION */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-start overflow-hidden">
        {/* LEFT CONTENT */}
        <div ref={heroRef} className="col-span-1 lg:col-span-5 space-y-6">
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight tracking-tight">
            Transforming
            <br className="hidden md:block" />
            <span className="text-[#C1121F]"> Strength</span> Into
            <br className="hidden md:block" />
            <span className="md:hidden"> </span>Performance
          </h1>
          <p className="text-zinc-400 max-w-md text-sm md:text-base">
            Premium training programs crafted for athletes who demand more from
            their bodies and minds.
          </p>

          <div className="flex items-center gap-6">
            <button className="bg-[#C1121F] px-8 py-3.5 rounded-full text-sm font-bold hover:bg-white hover:text-[#C1121F] hover:scale-105 transition-all duration-300 shadow-[0_0_15px_rgba(193,18,31,0.3)] hover:shadow-[0_0_25px_rgba(255,255,255,0.4)]">
              Join Now
            </button>
            <button className="flex items-center gap-2 text-sm text-zinc-300 hover:text-white transition-colors group">
              <div className="w-10 h-10 rounded-full border border-zinc-600 flex items-center justify-center group-hover:border-red-500 group-hover:bg-red-500/10 transition-all duration-300">
                <Play size={16} className="group-hover:text-red-500 group-hover:scale-110 transition-transform duration-300 ml-1" />
              </div>
              Watch Intro
            </button>
          </div>
          <div className="relative rounded-3xl overflow-hidden bg-zinc-900 group cursor-pointer mt-8">
            <img
              src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1600&q=80"
              alt="Gym Workout"
              className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
            <div className="absolute bottom-5 left-5">
              <h4 className="font-bold text-xl group-hover:translate-x-2 transition-transform duration-300">HIIT</h4>
            </div>
          </div>
        </div>

        {/* RIGHT GRID */}
        <div ref={gridRef} className="col-span-1 lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 grid-rows-2 gap-6">
          {/* LARGE CARD */}
          <div className="class-card col-span-1 sm:col-span-2 row-span-1 relative rounded-3xl overflow-hidden bg-zinc-900 min-h-[300px] group cursor-pointer border border-transparent hover:border-red-600/30 transition-colors duration-500">
            <video
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
              src="https://www.w3schools.com/html/mov_bbb.mp4"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent pointer-events-none transition-opacity duration-500 group-hover:opacity-80" />
            <div className="absolute bottom-6 left-6 z-10">
              <h3 className="text-3xl font-bold group-hover:translate-x-2 transition-transform duration-300 drop-shadow-lg">Strength Training</h3>
              <p className="text-sm text-zinc-300 group-hover:translate-x-2 transition-transform duration-300 delay-75">
                Build raw power & discipline
              </p>
            </div>
            {/* Hover arrow corner */}
            <div className="absolute top-6 right-6 w-12 h-12 bg-white/10 rounded-full backdrop-blur-sm flex items-center justify-center translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500 ease-out">
              <ChevronRight className="text-white" />
            </div>
          </div>

          {/* SMALL CARD */}
          <div className="class-card relative rounded-3xl overflow-hidden bg-zinc-900 min-h-[250px] group cursor-pointer border border-transparent hover:border-white/20 transition-colors duration-500">
            <video
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
              src="https://www.w3schools.com/html/movie.mp4"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
            <div className="absolute bottom-5 left-5 z-10">
              <h4 className="font-bold text-xl group-hover:translate-x-2 transition-transform duration-300">HIIT</h4>
            </div>
          </div>

          {/* SMALL CARD */}
          <div className="class-card relative rounded-3xl overflow-hidden bg-zinc-900 min-h-[250px] group cursor-pointer border border-transparent hover:border-white/20 transition-colors duration-500">
            <video
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
              src="https://www.w3schools.com/html/mov_bbb.mp4"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
            <div className="absolute bottom-5 left-5 z-10">
              <h4 className="font-bold text-xl group-hover:translate-x-2 transition-transform duration-300">Power Lifting</h4>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
