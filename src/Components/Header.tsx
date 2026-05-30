import { useState } from "react";

const navLinks = [
  { label: "Home", href: "#" },
  { label: "Doctors", href: "#doctors" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-md shadow-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#"
          className="group flex shrink-0 items-center gap-2.5 rounded-lg outline-none ring-teal-500/40 focus-visible:ring-2"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-teal-500 to-emerald-600 text-white shadow-md shadow-teal-500/25 transition group-hover:shadow-lg group-hover:shadow-teal-500/30">
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M12 3v18M3 12h18" />
            </svg>
          </span>
          <div className="flex flex-col leading-tight">
            <span className="text-lg font-semibold tracking-tight text-slate-900">
              MedCare
            </span>
            <span className="text-[11px] font-medium uppercase tracking-wider text-teal-600">
              Doctors App
            </span>
          </div>
        </a>

        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Main"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-teal-50 hover:text-teal-800"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#login"
            className="text-sm font-medium text-slate-600 transition hover:text-teal-700"
          >
            Log in
          </a>
          <a
            href="#book"
            className="rounded-full bg-linear-to-r from-teal-600 to-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-teal-600/25 transition hover:from-teal-500 hover:to-emerald-500 hover:shadow-lg hover:shadow-teal-600/30"
          >
            Book appointment
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-teal-200 hover:bg-teal-50 hover:text-teal-800 md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span className="sr-only">Toggle menu</span>
          {menuOpen ? (
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav"
          className="border-t border-slate-100 bg-white/95 backdrop-blur-md md:hidden"
        >
          <nav className="mx-auto flex max-w-6xl flex-col gap-0.5 px-4 py-3 sm:px-6" aria-label="Mobile">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-teal-50 hover:text-teal-800"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <hr className="my-2 border-slate-100" />
            <a
              href="#login"
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
              onClick={() => setMenuOpen(false)}
            >
              Log in
            </a>
            <a
              href="#book"
              className="mt-1 rounded-xl bg-linear-to-r from-teal-600 to-emerald-600 px-3 py-3 text-center text-sm font-semibold text-white shadow-md"
              onClick={() => setMenuOpen(false)}
            >
              Book appointment
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Header;
