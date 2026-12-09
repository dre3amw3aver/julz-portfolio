export default function Hero() {
  return (
    <section
      id="home"
      className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-20 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
    >
        {/* Left Scrapbook Collage Visual */}
      <div className="lg:col-span-5 relative flex justify-center items-center min-h-[320px]">
        {/* Manila Folder Backing */}
        <div className="w-72 h-64 sm:w-80 sm:h-72 bg-[#efe3c8] dark:bg-[#2b2620] rounded-xl shadow-md -rotate-6 border border-stone-300/80 dark:border-stone-700 relative p-4">
          <div className="w-24 h-5 bg-[#efe3c8] dark:bg-[#2b2620] border-t border-x border-stone-300/80 dark:border-stone-700 rounded-t-md -top-5 left-4 absolute" />
          <span className="text-[11px] uppercase tracking-widest text-stone-500 dark:text-stone-400">
            Archive // 2026
          </span>
        </div>

        {/* Polaroid Card 1 */}
        <div className="absolute -top-2 left-4 sm:left-8 bg-white dark:bg-stone-800 p-2.5 pb-6 shadow-lg border border-stone-200 dark:border-stone-700 rotate-[-10deg] w-44">
          {/* Washi Tape */}
          <div className="w-14 h-4 bg-rose-200/80 dark:bg-rose-900/60 -top-2 left-1/2 -translate-x-1/2 absolute rotate-2" />
          <div className="h-28 bg-gradient-to-br from-rose-100 via-amber-50 to-stone-200 dark:from-stone-700 dark:to-stone-600 flex items-center justify-center text-xs text-stone-600 dark:text-stone-200 font-medium">
            UI/UX & Frontend
          </div>
          <p className="font-serif-editorial italic text-sm text-stone-700 dark:text-stone-300 mt-2 text-center">
            Curated Interfaces
          </p>
        </div>

        {/* Postcard / Stamp Card 2 */}
        <div className="absolute bottom-0 right-4 sm:right-6 bg-[#f7efe1] dark:bg-stone-800 p-4 shadow-lg border border-stone-300 dark:border-stone-700 rotate-6 w-52">
          <div className="flex justify-between items-start mb-2">
            <span className="text-[10px] tracking-widest uppercase text-stone-500 dark:text-stone-400">
              Manila, PH
            </span>
            <span className="px-1.5 py-0.5 text-[10px] border border-dashed border-rose-400 text-rose-600 dark:text-rose-300">
              BSIT
            </span>
          </div>
          <p className="font-serif-editorial text-lg leading-snug text-stone-800 dark:text-stone-100">
            “Design is intelligence made visible.”
          </p>
        </div>
      </div>

      {/* Right Editorial Intro */}
      <div className="lg:col-span-7 space-y-5 text-left">
        <span className="inline-block px-3.5 py-1 rounded-full text-xs tracking-wide border border-stone-400/70 dark:border-stone-600 text-stone-700 dark:text-stone-300 bg-white/60 dark:bg-stone-800/60">
          Frontend Developer & UI/UX Designer • BS Information Technology
        </span>

        <h1 className="font-serif-editorial text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-stone-900 dark:text-stone-50 leading-[1.05]">
          Julianne A. Bandolon
        </h1>

        <p className="text-lg sm:text-xl text-stone-700 dark:text-stone-300 font-normal max-w-2xl leading-relaxed">
          Crafting tactile digital experiences where clean code meets curated design.
        </p>

        <div className="pt-2 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="px-6 py-2.5 rounded-full bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900 text-sm font-medium hover:opacity-90 transition shadow-sm"
          >
            Explore My Scrapbook
          </a>
          <a
            href="#contact"
            className="px-6 py-2.5 rounded-full border border-stone-600 dark:border-stone-500 text-stone-800 dark:text-stone-200 text-sm font-medium hover:bg-[#c8d8e4] hover:border-[#9eb7c9] hover:text-stone-900 dark:hover:bg-stone-800 transition"
          >
            Let’s Connect
          </a>
        </div>
      </div>
    </section>
  );
}