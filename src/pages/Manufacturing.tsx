import SectionTitle from "../components/SectionTitle";

const methods = ["CAD / CAE workflow", "3D printing process design", "STL visualization", "Prototype iteration"];

export default function Manufacturing() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
      <SectionTitle
        eyebrow="Manufacturing"
        title="Digital manufacturing for acoustic prototypes."
        description="A workspace for documenting geometry generation, 3D printing, fixture design, and production-oriented experiments."
      />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {methods.map((item) => (
          <article key={item} className="rounded-lg border border-white/10 bg-white/[0.035] p-6">
            <h3 className="text-lg font-semibold text-white">{item}</h3>
            <p className="mt-3 text-sm leading-6 text-steel">
              Notes, images, parameters, and test results can be added here as the lab archive grows.
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

