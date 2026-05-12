import { Github, Mail } from "lucide-react";
import { site } from "../content/site";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/30">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <p className="text-lg font-semibold text-white">{site.name}</p>
          <p className="mt-2 text-sm text-steel">Copyright © {new Date().getFullYear()} {site.owner}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={site.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm text-platinum hover:text-signal">
            <Github size={16} /> GitHub
          </a>
          <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 text-sm text-platinum hover:text-signal">
            <Mail size={16} /> Email
          </a>
        </div>
      </div>
    </footer>
  );
}

