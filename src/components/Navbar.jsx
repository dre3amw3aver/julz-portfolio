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