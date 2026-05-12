import SectionTitle from "../components/SectionTitle";

const activities = ["Lab notes", "Exhibition records", "Prototype logs", "Measurement sessions"];

export default function Activities() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
      <SectionTitle
        eyebrow="Activities"
        title="Activity records and research timeline."
        description="A future log for exhibitions, experiments, project milestones, and development notes."
      />
      <div className="space-y-4">
        {activities.map((item) => (
          <article key={item} className="rounded-lg border border-white/10 bg-graphite/70 p-6">
            <h3 className="text-lg font-semibold text-white">{item}</h3>
            <p className="mt-2 text-sm leading-6 text-steel">Content placeholder prepared for CMS or Markdown migration.</p>
          </article>
        ))}
      </div>
    </section>
  );
}

