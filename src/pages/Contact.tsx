import { Github, Mail } from "lucide-react";
import SectionTitle from "../components/SectionTitle";
import { site } from "../content/site";

export default function Contact() {
  return (
    <section className="mx-auto max-w-5xl px-5 py-20 md:px-8">
      <SectionTitle
        eyebrow="Contact"
        title="Connect with PhilAudio LAB."
        description="For research discussion, acoustic design collaboration, prototype development, or project documentation."
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <a href={`mailto:${site.email}`} className="rounded-lg border border-white/10 bg-white/[0.035] p-6 hover:border-signal/60">
          <Mail className="mb-5 text-signal" />
          <h3 className="text-xl font-semibold text-white">Email</h3>
          <p className="mt-3 text-steel">{site.email}</p>
        </a>
        <a href={site.github} target="_blank" rel="noreferrer" className="rounded-lg border border-white/10 bg-white/[0.035] p-6 hover:border-signal/60">
          <Github className="mb-5 text-signal" />
          <h3 className="text-xl font-semibold text-white">GitHub</h3>
          <p className="mt-3 text-steel">PonPhil2023</p>
        </a>
      </div>
    </section>
  );
}

