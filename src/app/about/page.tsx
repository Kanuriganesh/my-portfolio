export default function AboutPage() {
  const capabilities = [
    {
      domain: "AGENTIC AI & LLMS",
      tools: "LLM Orchestration, Tool-Calling Workflows, Reinforcement Learning, Hybrid AI Architectures",
    },
    {
      domain: "DATA SCIENCE & ML",
      tools: "Python, NumPy, Pandas, SciPy, Scikit-Learn, Statistical Modeling, Seaborn, Matplotlib",
    },
    {
      domain: "FULL-STACK & CLOUD",
      tools: "Next.js, React, TypeScript, Node.js, Express, Supabase, Twilio Voice APIs, Render, Vercel",
    },
    {
      domain: "APPLIED RESEARCH FOCUS",
      tools: "BioAI, Clinical Diagnostic Workflows, Autonomous Healthcare Systems, Applied Automation",
    },
  ];

  const milestones = [
    {
      period: "2026 — 2028",
      role: "MSc Artificial Intelligence (with Advanced Practice)",
      org: "Teesside University // United Kingdom",
      detail:
        "Specializing in autonomous agentic architectures, statistical machine learning, and clinical AI workflows—such as hybrid LLM orchestrators designed for hospital discharge automation.",
    },
    {
      period: "2025 — PRESENT",
      role: "Independent AI & Full-Stack Software Engineer",
      org: "Commercial Client Deliveries",
      detail:
        "Architecting, building, and shipping production software for real-world businesses—from automated voice-broadcasting admin platforms to customer-facing web portals.",
    },
    {
      period: "PREVIOUS",
      role: "Software Engineering Experience",
      org: "Wipro Limited",
      detail:
        "Enterprise software engineering background building disciplined system reliability, structured delivery, and production-grade technical execution.",
    },
    {
      period: "HORIZON // 2028+",
      role: "Doctoral Research Vision (BioAI & Healthcare)",
      org: "Nordic & European Research Focus",
      detail:
        "Focused on advancing salaried PhD research in BioAI, biomedical applications, and autonomous systems that directly elevate human health and capability.",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-40 px-6 pb-24">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Header & Vision Statement */}
        <div className="border-b border-white/15 pb-16 mb-16">
          <p className="text-xs font-bold tracking-[0.2em] text-gray-400 uppercase mb-4">
            KANURI GANESH
          </p>
          <h1 className="text-5xl md:text-7xl font-black tracking-[-0.02em] uppercase mb-8">
            About
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-4xl leading-relaxed font-light">
            I am an MSc Artificial Intelligence Engineer dedicated to advancing mankind through purposeful technology. My mission is to bridge rigorous AI research with production software building autonomous systems, clinical workflows, and commercial platforms that solve real human problems.
          </p>
        </div>

        {/* Two-Column Engineering Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Trajectory / Timeline (7 cols) */}
          <div className="lg:col-span-7">
            <h2 className="text-xs font-bold tracking-[0.2em] text-gray-400 uppercase mb-8">
              TRAJECTORY & RESEARCH
            </h2>
            <div className="space-y-6">
              {milestones.map((item, idx) => (
                <div
                  key={idx}
                  className="border border-white/20 p-8 bg-white/5 hover:border-white transition-colors duration-300"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold tracking-[0.15em] text-gray-400 uppercase mb-3">
                    <span>{item.org}</span>
                    <span className="text-white/60">{item.period}</span>
                  </div>
                  <h3 className="text-xl font-bold tracking-wider uppercase mb-3">
                    {item.role}
                  </h3>
                  <p className="text-gray-400 leading-relaxed text-sm md:text-base">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Technical Arsenal & Core Principles (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div>
              <h2 className="text-xs font-bold tracking-[0.2em] text-gray-400 uppercase mb-8">
                TECHNICAL ARCHITECTURE
              </h2>
              <div className="space-y-4">
                {capabilities.map((cap, idx) => (
                  <div
                    key={idx}
                    className="border border-white/20 p-6 bg-white/5 hover:border-white transition-colors duration-300"
                  >
                    <h3 className="text-sm font-bold tracking-[0.15em] uppercase text-white mb-2">
                      {cap.domain}
                    </h3>
                    <p className="text-sm text-gray-400 leading-relaxed">
                      {cap.tools}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Direct CTA Card */}
            <div className="border border-white/30 p-8 bg-white/[0.03]">
              <h3 className="text-lg font-bold tracking-widest uppercase mb-3">
                Let&apos;s Build What&apos;s Next
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed mb-6">
                Open to AI/ML engineering roles, research collaborations in BioAI, and high-impact custom software projects.
              </p>
              <a
                href="/contact"
                className="inline-flex items-center text-[12px] font-bold tracking-[0.1em] uppercase border border-white/40 px-6 py-3 hover:border-white hover:bg-white hover:text-black transition-all duration-300 text-white group"
              >
                INITIATE CONTACT
                <span className="ml-3 group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}