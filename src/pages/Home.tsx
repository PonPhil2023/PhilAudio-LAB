import Hero from "../components/Hero";
import ProjectCard from "../components/ProjectCard";
import SectionTitle from "../components/SectionTitle";
import { projects } from "../content/projects";
import { researchFocus } from "../content/research";
import { site } from "../content/site";

export default function Home() {
  return (
    <>
      <Hero />
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <SectionTitle eyebrow="Identity" title={site.owner} description={site.affiliation} />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {site.identity.map((item) => (
            <div key={item} className="rounded-lg border border-white/10 bg-white/[0.035] p-5 text-sm font-medium text-platinum">
              {item}
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.025]">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8">
          <SectionTitle
            eyebrow="Featured Projects"
            title="From acoustic ideas to measurable prototypes."
            description="Core work across computational design, Hi-Fi speaker development, waveguide tooling, and measurement systems."
          />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <SectionTitle eyebrow="Research Focus" title="Acoustic engineering as a connected workflow." />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {researchFocus.map((item) => (
            <article key={item.title} className="rounded-lg border border-white/10 bg-graphite/70 p-6">
              <h3 className="text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-steel">{item.description}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

