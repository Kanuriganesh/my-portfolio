const projects = [
  {
    id: "01",
    category: "AUTOMATION // ADMIN SOFTWARE",
    title: "Church Admin & Call Engine",
    description:
      "Custom administrative dashboard and automated communication system featuring integrated voice-call triggers, member management, and real-time operational controls.",
    tags: ["Full-Stack", "Voice Triggers", "Admin Dashboard"],
    link: "https://church-admin-drab.vercel.app/",
  },
  {
    id: "02",
    category: "COMMERCIAL // WEB PLATFORM",
    title: "Church Community Portal",
    description:
      "High-performance, responsive web platform engineered and delivered for a live organization—streamlining announcements, events, and community engagement.",
    tags: ["Web App", "Responsive UI", "Commercial Delivery"],
    link: "https://church-app-flax.vercel.app/",
  },
  {
    id: "03",
    category: "RETAIL // CUSTOMER SOFTWARE",
    title: "Mobile Repair Factory",
    description:
      "End-to-end customer-facing software built for a mobile repair business to manage service inquiries, device repair workflows, and client interactions.",
    tags: ["Customer Portal", "Service Workflow", "Production"],
    link: "https://mobilerepairfactory.vercel.app/",
  },
  {
    id: "04",
    category: "HOSPITALITY // DIGITAL STOREFRONT",
    title: "Nithin Scoop",
    description:
      "Bespoke web software engineered and sold to an ice cream brand—delivering a fast, modern digital storefront and product showcase designed to convert local customers.",
    tags: ["Custom Software", "Storefront", "Client Project"],
    link: "https://nithin-scoop.vercel.app/",
  },
];

export default function WorkPage() {
  return (
    <div className="bg-black text-white pt-12 sm:pt-16 px-4 sm:px-6 lg:px-8 pb-10 sm:pb-12">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Header Section */}
        <h1 className="text-5xl md:text-7xl font-black tracking-[-0.02em] uppercase mb-8">
          Selected Work
        </h1>
        <p className="text-gray-400 text-lg max-w-2xl mb-16">
          Production-grade web platforms, automation engines, and custom software engineered and delivered for real-world clients.
        </p>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="border border-white/20 p-10 hover:border-white transition-all duration-500 hover:-translate-y-2 group bg-white/5 relative overflow-hidden flex flex-col justify-between"
            >
              {/* Top Accent Bar */}
              <div className="absolute top-0 left-0 w-full h-1 bg-white scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>

              <div>
                {/* Top Metadata Row */}
                <div className="flex items-center justify-between text-xs font-bold tracking-[0.15em] text-gray-400 uppercase mb-6">
                  <span>{project.category}</span>
                  <span className="text-white/40">{project.id}</span>
                </div>

                {/* Title & Description */}
                <h2 className="text-2xl md:text-3xl font-bold tracking-wider uppercase mb-4">
                  {project.title}
                </h2>
                <p className="text-gray-400 leading-relaxed mb-8">
                  {project.description}
                </p>
              </div>

              <div>
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-semibold tracking-[0.1em] uppercase px-3 py-1 border border-white/15 text-gray-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Live Link Button */}
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-[12px] font-bold tracking-[0.1em] uppercase border border-white/40 px-6 py-3 hover:border-white hover:bg-white hover:text-black transition-all duration-300 text-white group/btn"
                >
                  LAUNCH LIVE SITE
                  <span className="ml-3 group-hover/btn:translate-x-1 transition-transform">
                    →
                  </span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}