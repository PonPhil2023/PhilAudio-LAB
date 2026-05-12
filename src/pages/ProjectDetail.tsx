import { Link, useParams } from "react-router-dom";
import SectionTitle from "../components/SectionTitle";
import { projects } from "../content/projects";
import { assetPath } from "../utils/assets";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return (
      <section className="mx-auto max-w-4xl px-5 py-20 md:px-8">
        <SectionTitle title="Project not found" description="The project route does not match the current content data." />
        <Link to="/projects" className="text-signal hover:text-ember">Back to Projects</Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="placeholder-grid aspect-[4/3] rounded-lg border border-white/10">
          <img
            src={assetPath(project.image)}
            alt=""
            className="h-full w-full rounded-lg object-cover opacity-0"
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />
        </div>
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-signal">{project.category}</p>
          <h1 className="font-display text-4xl font-semibold text-white md:text-6xl">{project.title}</h1>
          <p className="mt-5 text-xl leading-8 text-platinum">{project.subtitle}</p>
          <p className="mt-6 leading-8 text-steel">{project.description}</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="rounded border border-white/10 px-3 py-1.5 text-sm text-platinum/80">
                {tag}
              </span>
            ))}
          </div>
          <Link to="/projects" className="mt-10 inline-flex rounded-md border border-white/15 px-5 py-3 text-sm font-semibold text-white hover:border-signal">
            Back to Projects
          </Link>
        </div>
      </div>
    </section>
  );
}

