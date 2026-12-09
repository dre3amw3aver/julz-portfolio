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