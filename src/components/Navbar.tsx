import { Menu, X } from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { navigation } from "../content/navigation";
import { site } from "../content/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition ${isActive ? "text-signal" : "text-platinum/80 hover:text-white"}`;

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-carbon/88 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
        <NavLink to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid h-9 w-9 place-items-center rounded-md border border-signal/45 bg-signal/10 text-sm font-bold text-signal">
            PA
          </span>
          <span className="text-base font-semibold text-white">{site.name}</span>
        </NavLink>

        <div className="hidden items-center gap-6 lg:flex">
          {navigation.map((item) => (
            <NavLink key={item.path} to={item.path} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </div>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-md border border-white/10 text-white lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open ? (
        <div className="border-t border-white/10 bg-graphite lg:hidden">
          <div className="mx-auto grid max-w-7xl gap-1 px-5 py-4">
            {navigation.map((item) => (
              <NavLink key={item.path} to={item.path} className={linkClass} onClick={() => setOpen(false)}>
                <span className="block rounded-md px-3 py-3">{item.label}</span>
              </NavLink>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}

