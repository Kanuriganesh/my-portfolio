import { Project } from "@/data/projects";
import Link from "next/link";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="group border border-white/20 p-8 hover:border-white transition-colors bg-black">
      <h3 className="text-2xl font-bold uppercase tracking-wide mb-3">{project.title}</h3>
      <p className="text-gray-400 mb-6 font-light leading-relaxed">{project.summary}</p>
      
      <div className="mb-8">
        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span key={tech} className="px-3 py-1 bg-white/10 text-white text-[10px] font-bold tracking-wider uppercase">
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="flex gap-4 mt-auto">
        {project.githubUrl && (
          <Link 
            href={project.githubUrl} 
            className="text-xs font-bold tracking-[0.15em] uppercase border-b border-transparent hover:border-white transition-colors pb-1"
          >
            Source Code &rarr;
          </Link>
        )}
      </div>
    </div>
  );
}