export default function ServicesPage() {
  return (
    <div className="bg-black text-white pt-12 sm:pt-16 px-4 sm:px-6 lg:px-8 pb-10 sm:pb-12">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Header Section */}
        <h1 className="text-5xl md:text-7xl font-black tracking-[-0.02em] uppercase mb-8">
          Services
        </h1>
        <p className="text-gray-400 text-lg max-w-2xl mb-16">
          From advanced autonomous AI systems to full-stack web and mobile applications, we engineer scalable, high-performance technology tailored to your exact vision.
        </p>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Card 1: AI */}
          <div className="border border-white/20 p-10 hover:border-white transition-all duration-500 hover:-translate-y-2 group bg-white/5 relative overflow-hidden">
            {/* AI Microchip SVG */}
            <svg className="w-10 h-10 mb-6 text-white opacity-70 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 19.5V21M12 3v1.5m0 15V21m3.75-18v1.5m0 15V21m-9-1.5h10.5a2.25 2.25 0 0 0 2.25-2.25V6.75a2.25 2.25 0 0 0-2.25-2.25H6.75A2.25 2.25 0 0 0 4.5 6.75v10.5a2.25 2.25 0 0 0 2.25 2.25Z" />
            </svg>
            <h2 className="text-2xl font-bold tracking-widest uppercase mb-4">Artificial Intelligence</h2>
            <p className="text-gray-400 leading-relaxed">
              Autonomous agentic workflows, scalable LLM orchestrators, and AI-driven pipelines engineered for complex decision-making and real-world impact.
            </p>
            <div className="absolute top-0 left-0 w-full h-1 bg-white scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
          </div>

          {/* Card 2: Web */}
          <div className="border border-white/20 p-10 hover:border-white transition-all duration-500 hover:-translate-y-2 group bg-white/5 relative overflow-hidden">
            {/* Global Web SVG */}
            <svg className="w-10 h-10 mb-6 text-white opacity-70 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A11.954 11.954 0 0 1 12 13.5c-2.998 0-5.74 1.1-7.843 2.918m15.686 0A8.959 8.959 0 0 1 12 21m0 0a8.959 8.959 0 0 1-8.716-6.747" />
            </svg>
            <h2 className="text-2xl font-bold tracking-widest uppercase mb-4">Web Applications</h2>
            <p className="text-gray-400 leading-relaxed">
              High-performance, fully responsive web applications built with modern frameworks like Next.js and React to deliver seamless digital experiences.
            </p>
            <div className="absolute top-0 left-0 w-full h-1 bg-white scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
          </div>

          {/* Card 3: Mobile */}
          <div className="border border-white/20 p-10 hover:border-white transition-all duration-500 hover:-translate-y-2 group bg-white/5 relative overflow-hidden">
            {/* Smartphone Wireframe SVG */}
            <svg className="w-10 h-10 mb-6 text-white opacity-70 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 0 0 6 3.75v16.5a2.25 2.25 0 0 0 2.25 2.25h7.5A2.25 2.25 0 0 0 18 20.25V3.75a2.25 2.25 0 0 0-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
            </svg>
            <h2 className="text-2xl font-bold tracking-widest uppercase mb-4">Mobile Apps</h2>
            <p className="text-gray-400 leading-relaxed">
              Sleek, intuitive, and highly functional mobile applications designed to engage users and perform flawlessly across iOS and Android ecosystems.
            </p>
            <div className="absolute top-0 left-0 w-full h-1 bg-white scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
          </div>

          {/* Card 4: Software */}
          <div className="border border-white/20 p-10 hover:border-white transition-all duration-500 hover:-translate-y-2 group bg-white/5 relative overflow-hidden">
            {/* Code Syntax SVG */}
            <svg className="w-10 h-10 mb-6 text-white opacity-70 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" />
            </svg>
            <h2 className="text-2xl font-bold tracking-widest uppercase mb-4">Custom Software</h2>
            <p className="text-gray-400 leading-relaxed">
              Robust backend architectures, database design, and end-to-end custom software solutions tailored perfectly to your specific business logic.
            </p>
            <div className="absolute top-0 left-0 w-full h-1 bg-white scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
          </div>
        </div>
      </div>
    </div>
  );
}