import { useState } from "react";

export default function Navbar({ darkMode, setDarkMode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: "home", href: "#home" },
    { label: "about", href: "#about" },
    { label: "projects", href: "#projects" },
    { label: "github", href: "#github" },
    { label: "contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-[#faf7f2]/85 dark:bg-[#191716]/85 border-b border-stone-300/60 dark:border-stone-800 transition-colors">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        {/* Brand Monogram */}
        <a
          href="#home"
          className="font-serif-editorial text-2xl font-semibold tracking-tight text-stone-900 dark:text-stone-100"
        >
          julianne<span className="text-rose-500">.</span>
        </a>

        <ul className="hidden md:flex items-center gap-3">
          {navLinks.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                className="px-5 py-1.5 rounded-full border border-stone-500/60 dark:border-stone-600 text-sm text-stone-800 dark:text-stone-200 hover:bg-[#c8d8e4] hover:border-[#9eb7c9] hover:text-stone-900 dark:hover:bg-stone-700 dark:hover:text-white transition-all duration-200"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right Controls: Theme Toggle + Mobile Hamburger */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle Dark Mode"
            className="px-3.5 py-1.5 rounded-full border border-stone-500/60 dark:border-stone-600 text-xs font-medium text-stone-800 dark:text-stone-200 hover:bg-stone-200/70 dark:hover:bg-stone-800 transition cursor-pointer"
          >
            {darkMode ? "☀ Light" : "☾ Dark"}
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle Menu"
            className="md:hidden px-3 py-1.5 rounded-full border border-stone-500/60 dark:border-stone-600 text-sm text-stone-800 dark:text-stone-200"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden px-6 pb-5 pt-2 flex flex-wrap gap-2 border-t border-stone-200 dark:border-stone-800 bg-[#faf7f2] dark:bg-[#191716]">
          {navLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="px-4 py-1.5 rounded-full border border-stone-400 dark:border-stone-600 text-sm text-stone-800 dark:text-stone-200"
            >
              {label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}