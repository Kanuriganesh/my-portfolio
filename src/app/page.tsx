import ServicesPage from "./services/page";
import WorkPage from "./work/page";

export default function Home() {
  return (
    <div className="w-full overflow-x-hidden bg-black m-0 p-0">
      {/* HERO SECTION */}
      <section className="relative h-screen w-full flex items-center overflow-hidden">
        {/* Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          style={{ transform: "translateY(-50%) scaleX(-1)" }}
          className="absolute top-1/2 right-0 h-[120vh] sm:h-[150vh] md:h-[180vh] w-auto z-0 max-w-none pointer-events-none"
        >
          <source src="/mars-bg.mp4" type="video/mp4" />
        </video>

        {/* Gradient Shadow Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 md:via-black/60 to-black/30 md:to-transparent z-10"></div>

        {/* Text Content */}
        <div className="relative z-20 w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20">
          <div className="max-w-xl">
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[90px] font-bold uppercase leading-[0.9] md:leading-[0.85] tracking-tighter text-white mb-5 sm:mb-6">
              BUILDING
              <br />
              AGENTIC
              <br />
              SYSTEMS
            </h1>

            <p className="text-sm sm:text-[15px] md:text-[16px] text-white/90 font-light leading-relaxed mb-7 sm:mb-10 max-w-sm sm:max-w-md">
              MSc Artificial Intelligence Engineer driven by a singular vision: to leverage autonomous AI and robust LLM architectures for the betterment of humanity. Building the intelligent systems that will shape our future.
            </p>

            <a
              href="#services"
              className="group inline-flex items-center justify-center gap-4 border border-white px-7 sm:px-10 py-3.5 sm:py-4 text-xs sm:text-[13px] font-bold tracking-[0.15em] uppercase text-white transition-all hover:bg-white hover:text-black w-full sm:w-auto"
            >
              Explore
              <span className="transform transition-transform group-hover:translate-x-1">
                &rarr;
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION (0 outer margin) */}
      <div id="services" className="bg-black m-0">
        <ServicesPage />
      </div>

      {/* WORK SECTION (0 outer margin) */}
      <div id="work" className="bg-black m-0">
        <WorkPage />
      </div>
    </div>
  );
}