import SectionTitle from "../components/SectionTitle";

const products = ["Hi-Fi loudspeaker concepts", "Waveguide and baffle experiments", "3D printed acoustic parts", "Measurement-informed prototypes"];

export default function AcousticProducts() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
      <SectionTitle
        eyebrow="Acoustic Products"
        title="Product thinking for loudspeakers and acoustic systems."
        description="A future catalog for speaker concepts, enclosure studies, acoustic parts, and manufacturable design explorations."
      />
      <div className="grid gap-5 md:grid-cols-2">
        {products.map((item) => (
          <div key={item} className="rounded-lg border border-white/10 bg-graphite/70 p-7">
            <h3 className="text-xl font-semibold text-white">{item}</h3>
            <p className="mt-4 leading-7 text-steel">
              Reserved for project notes, images, measurements, CAD renders, and manufacturing details.
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

