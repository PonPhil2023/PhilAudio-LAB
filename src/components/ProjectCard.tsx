import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { Project } from "../content/projects";
import { assetPath } from "../utils/assets";

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group overflow-hidden rounded-lg border border-white/10 bg-white/[0.035] shadow-glow transition hover:-translate-y-1 hover:border-signal/45">
      <div className="placeholder-grid relative aspect-[16/9] overflow-hidden">
        <img
          src={assetPath(project.image)}
          alt=""
          className="h-full w-full object-cover opacity-0"
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
        />
        <div className="absolute inset-0 flex items-end justify-between p-5">
          <span className="rounded-full border border-white/15 bg-black/40 px-3 py-1 text-xs uppercase tracking-[0.18em] text-platinum">
            {project.category}
          </span>
          <span className="h-10 w-10 rounded-full border border-white/15 bg-black/40" />
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold text-white">{project.title}</h3>
        <p className="mt-2 min-h-12 text-sm leading-6 text-steel">{project.subtitle}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="rounded border border-white/10 px-2.5 py-1 text-xs text-platinum/80">
              {tag}
            </span>
          ))}
        </div>
        <Link
          to={`/projects/${project.slug}`}
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-signal transition group-hover:text-ember"
        >
          View Detail <ArrowUpRight size={16} />
        </Link>
      </div>
    </article>
  );
}

