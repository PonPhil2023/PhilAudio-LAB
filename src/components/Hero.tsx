import { ArrowRight, Github } from "lucide-react";
import { Link } from "react-router-dom";
import { site } from "../content/site";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-white/10">
      <div className="mx-auto grid min-h-[78vh] max-w-7xl items-center gap-12 px-5 py-24 md:grid-cols-[1.05fr_0.95fr] md:px-8">
        <div>
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.28em] text-signal">
            Acoustic Research Portfolio
          </p>
          <h1 className="max-w-4xl font-display text-5xl font-semibold leading-tight text-white md:text-7xl">
            {site.name}
          </h1>
          <p className="mt-6 max-w-3xl text-lg font-medium text-platinum md:text-xl">{site.tagline}</p>
          <p className="mt-5 max-w-2xl text-base leading-8 text-steel md:text-lg">{site.description}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-md bg-signal px-5 py-3 text-sm font-semibold text-black transition hover:bg-ember"
            >
              View Projects <ArrowRight size={17} />
            </Link>
            <Link
              to="/research"
              className="inline-flex items-center gap-2 rounded-md border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-signal/70"
            >
              Research Topics
            </Link>
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-signal/70"
            >
              <Github size={17} /> GitHub
            </a>
          </div>
        </div>

        <div className="noise-panel rounded-lg border border-white/10 p-6">
          <div className="placeholder-grid aspect-square rounded-md border border-white/10 p-6">
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-platinum/70">
                <span>CAE</span>
                <span>DSP</span>
                <span>CAD</span>
              </div>
              <div>
                <div className="mb-5 h-px w-full bg-gradient-to-r from-transparent via-signal to-transparent" />
                <p className="text-2xl font-semibold text-white">Engineering audio systems from model to measurement.</p>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {["SDF", "NFS", "STL"].map((item) => (
                  <div key={item} className="rounded border border-white/10 bg-black/25 px-3 py-4 text-center text-sm text-platinum">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

