"use client";
import { useState, FormEvent } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    inquiryType: "AI & Agentic Systems",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">("idle");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("submitting");

    try {
      // Replace 447XXXXXXXXX with your full WhatsApp number in international format (no + or spaces)
      const phoneNumber = 4407344754239;

      const text = [
        `New Portfolio Inquiry (${formData.inquiryType})`,
        `Name: ${formData.name}`,
        `Email: ${formData.email}`,
        `Message: ${formData.message}`,
      ].join("\n");

      const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;

      window.open(whatsappUrl, "_blank", "noopener,noreferrer");

      setStatus("sent");
      setFormData({
        name: "",
        email: "",
        inquiryType: "AI & Agentic Systems",
        message: "",
      });
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white pt-40 px-6 pb-24">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="border-b border-white/15 pb-16 mb-16">
          <p className="text-xs font-bold tracking-[0.2em] text-gray-400 uppercase mb-4">
            DIRECT CHANNEL
          </p>
          <h1 className="text-5xl md:text-7xl font-black tracking-[-0.02em] uppercase mb-8">
            Contact
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl leading-relaxed">
            Whether you are looking for an AI engineer, a PhD or BioAI research collaborator, or a custom web, mobile, or automation build—send a transmission below.
          </p>
        </div>

        {/* Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Form Card (7 cols) */}
          <div className="lg:col-span-7 border border-white/20 p-8 md:p-10 bg-white/5 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-white/40"></div>
            <h2 className="text-xl font-bold tracking-widest uppercase mb-6">
              Send a Message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-xs font-bold tracking-[0.15em] uppercase text-gray-300 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Kanuri Ganesh"
                  className="w-full bg-black/70 border border-white/20 px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-white transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-bold tracking-[0.15em] uppercase text-gray-300 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="name@domain.com"
                  className="w-full bg-black/70 border border-white/20 px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-white transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-bold tracking-[0.15em] uppercase text-gray-300 mb-2">
                  Scope / Track
                </label>
                <select
                  value={formData.inquiryType}
                  onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                  className="w-full bg-black border border-white/20 px-4 py-3 text-white focus:outline-none focus:border-white transition-colors"
                >
                  <option value="AI & Agentic Systems">AI &amp; Agentic Systems</option>
                  <option value="Custom Software / Web / Mobile">Custom Software / Web / Mobile</option>
                  <option value="BioAI / Research & PhD">BioAI / Research &amp; PhD</option>
                  <option value="Internship / Engineering Role">Internship / Engineering Role</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold tracking-[0.15em] uppercase text-gray-300 mb-2">
                  Project or Opportunity Details
                </label>
                <textarea
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about what you are building, timeline, and goals..."
                  className="w-full bg-black/70 border border-white/20 px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-white transition-colors"
                />
              </div>
              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex items-center text-[12px] font-bold tracking-[0.12em] uppercase border border-white/40 px-8 py-4 hover:border-white hover:bg-white hover:text-black transition-all duration-300 text-white disabled:opacity-50 group"
              >
                {status === "submitting" ? "TRANSMITTING..." : "TRANSMIT MESSAGE"}
                <span className="ml-3 group-hover:translate-x-1 transition-transform">→</span>
              </button>

              {status === "sent" && (
                <p className="text-sm text-white border border-white/30 bg-white/10 px-4 py-3">
                  Sent
                </p>
              )}
              {status === "error" && (
                <p className="text-sm text-red-400 border border-red-400/30 bg-red-950/30 px-4 py-3">
                  Something went wrong while sending. Please try again or email directly.
                </p>
              )}
            </form>
          </div>

          {/* Right: Direct Info Cards (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-white/20 p-8 bg-white/5 hover:border-white transition-all duration-300">
              <p className="text-xs font-bold tracking-[0.15em] text-gray-400 uppercase mb-2">
                BASE OF OPERATIONS
              </p>
              <h3 className="text-xl font-bold tracking-wider uppercase mb-2">
                Middlesbrough, United Kingdom
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                MSc Artificial Intelligence (with Advanced Practice) at Teesside University; available for UK opportunities and remote global builds.
              </p>
            </div>

            <div className="border border-white/20 p-8 bg-white/5 hover:border-white transition-all duration-300">
              <p className="text-xs font-bold tracking-[0.15em] text-gray-400 uppercase mb-2">
                DIRECT EMAIL
              </p>
              <h3 className="text-xl font-bold tracking-wider uppercase mb-3">
                Kanuri Ganesh
              </h3>
              <a
                href="mailto:ghanikanuri@gmail.com"
                className="inline-flex items-center text-xs font-bold tracking-[0.12em]  border-b border-white pb-1 hover:text-gray-300 transition-colors"
              >
                ghanikanuri@gmail.com
              </a>
            </div>

            <div className="border border-white/20 p-8 bg-white/5 hover:border-white transition-all duration-300">
              <p className="text-xs font-bold tracking-[0.15em] text-gray-400 uppercase mb-2">
                FOCUS AREAS
              </p>
              <p className="text-sm text-gray-300 leading-relaxed">
                Autonomous LLM agents, statistical &amp; ML pipelines, BioAI workflows, Next.js/React web apps, and bespoke business software.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}