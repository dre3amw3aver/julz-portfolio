import { useState, useMemo } from "react";
import { skillsData } from "../data/portfolioData";

export default function About() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Frontend", "Mobile", "Backend", "Database", "Low-Code", "Design"];

  const filteredSkills = useMemo(() => {
    if (selectedCategory === "All") return skillsData;
    return skillsData.filter((skill) => skill.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="about" className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Bio Card (Scrapbook Note) */}
        <div className="lg:col-span-6 bg-white/90 dark:bg-stone-900/90 p-7 sm:p-9 rounded-2xl border border-stone-300/80 dark:border-stone-800 shadow-sm relative">
          {/* Decorative Paperclip Badge */}
          <span className="absolute -top-3 right-6 px-3 py-0.5 text-xs rounded-full bg-[#efe3c8] dark:bg-stone-800 border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300">
            about me
          </span>

          <h2 className="font-serif-editorial text-4xl font-semibold text-stone-900 dark:text-stone-100 mb-4">
            A developer with a designer’s eye.
          </h2>

          <p className="text-stone-700 dark:text-stone-300 leading-relaxed text-sm sm:text-base space-y-4">
            I’m <strong className="font-semibold text-stone-900 dark:text-white">Julianne A. Bandolon</strong>, an Information Technology student passionate about bridging the gap between logic and aesthetics. While I enjoy building structured systems with Python, Java, MySQL, and OutSystems, my favorite part of development is UI/UX design—turning wireframes into responsive, interactive web experiences.
          </p>
          <p className="text-stone-700 dark:text-stone-300 leading-relaxed text-sm sm:text-base mt-4">
            Whether I’m crafting mobile interfaces in Flutter or engineering component-based React applications, I treat every project like a curated scrapbook: intentional, expressive, and built for people.
          </p>
        </div>

        {/* Interactive Tech Stack */}
        <div className="lg:col-span-6 space-y-5">
          <div>
            <h3 className="font-serif-editorial text-3xl font-semibold text-stone-900 dark:text-stone-100">
              Tools & Tech Stack
            </h3>
            <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">
              Filter by discipline to explore my core technologies.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1 rounded-full text-xs border transition cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-stone-900 text-white border-stone-900 dark:bg-stone-100 dark:text-stone-900 dark:border-stone-100"
                    : "border-stone-400/70 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-200/60 dark:hover:bg-stone-800"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Skills Stickers */}
          <div className="flex flex-wrap gap-3 pt-2">
            {filteredSkills.map(({ id, name, category }) => (
              <div
                key={id}
                className="px-4 py-2.5 rounded-xl bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 shadow-xs flex items-center gap-2.5"
              >
                <span className="w-2 h-2 rounded-full bg-rose-400" />
                <span className="text-sm font-medium text-stone-800 dark:text-stone-100">
                  {name}
                </span>

                <span className="text-[11px] text-stone-500 dark:text-stone-400">
                  ({category})
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}