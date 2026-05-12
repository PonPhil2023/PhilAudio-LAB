import SectionTitle from "../components/SectionTitle";
import { researchFocus } from "../content/research";

export default function Research() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
      <SectionTitle
        eyebrow="Research"
        title="Research topics connecting sound, geometry, and fabrication."
        description="Focused themes for electroacoustic systems, AI-assisted acoustic modeling, measurement automation, and digitally manufactured structures."
      />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {researchFocus.map((item) => (
          <article key={item.title} className="rounded-lg border border-white/10 bg-white/[0.035] p-7">
            <h3 className="text-xl font-semibold text-white">{item.title}</h3>
            <p className="mt-4 leading-7 text-steel">{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

