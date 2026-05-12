import SectionTitle from "../components/SectionTitle";
import { site } from "../content/site";

export default function About() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
      <SectionTitle
        eyebrow="About"
        title={site.owner}
        description="A portfolio for acoustic product development, computational engineering, and digitally manufactured research prototypes."
      />
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="noise-panel rounded-lg border border-white/10 p-8">
          <p className="text-2xl font-semibold text-white">{site.affiliation}</p>
          <p className="mt-5 leading-8 text-steel">
            PhilAudio LAB collects the research direction, product experiments, and engineering tools behind Youkie Peng's audio work.
            The site is structured for long-term portfolio growth and future CMS-based content editing.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {site.identity.map((item) => (
            <div key={item} className="rounded-lg border border-white/10 bg-white/[0.035] p-6">
              <h3 className="text-lg font-semibold text-white">{item}</h3>
              <p className="mt-3 text-sm leading-6 text-steel">
                Applied across acoustic simulation, product prototyping, measurement, visualization, and fabrication workflows.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

