export default function Footer() {
  return (
    <footer className="border-t border-stone-300/70 dark:border-stone-800 py-8 mt-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-600 dark:text-stone-400">
        <p>© {new Date().getFullYear()} Julianne A. Bandolon. Curated with React & Tailwind CSS.</p>
        <a href="#home" className="hover:underline">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}