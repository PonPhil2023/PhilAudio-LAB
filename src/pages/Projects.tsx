import ProjectCard from "../components/ProjectCard";
import SectionTitle from "../components/SectionTitle";
import { projects } from "../content/projects";

export default function Projects() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
      <SectionTitle
        eyebrow="Projects"
        title="Portfolio systems for acoustic research and design."
        description="A curated map of computational tools, speaker projects, waveguide design workflows, and measurement experiments."
      />
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}

