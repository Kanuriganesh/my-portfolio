export interface Project {
  id: string;
  title: string;
  summary: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export const projectsData: Project[] = [
  {
    id: "nhs-discharge-agent",
    title: "NHS Discharge Summary Automation",
    summary: "Agentic AI architecture designed to automate medical discharge summaries with human-in-the-loop validation, safety guardrails, and diagnostic workflows.",
    techStack: ["Python", "LangChain", "LLMs", "BioAI"],
    githubUrl: "https://github.com/yourusername/nhs-discharge-agent"
  },
  {
    id: "football-llm-assistant",
    title: "Football LLM Assistant",
    summary: "Custom LLM assistant capable of real-time Q&A, executing actions, and retrieving live sports news through tool-calling and API integration.",
    techStack: ["Python", "LLMs", "RAG", "APIs"],
    githubUrl: "https://github.com/yourusername/football-llm"
  },
  {
    id: "voice-broadcast-endpoint",
    title: "Voice-Broadcasting Endpoint",
    summary: "Node.js and Express backend handling voice broadcasts with real-time status syncing and remote database integration.",
    techStack: ["Node.js", "Express", "Twilio Calls API", "Supabase"],
    githubUrl: "https://github.com/yourusername/voice-broadcast"
  }
];