import { useState } from "react";
import { projectsData } from "../data/portfolioData";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(projectsData[0]);
  const [slideIndex, setSlideIndex] = useState(0);

  const handleSelectProject = (project) => {
    setSelectedProject(project);
    setSlideIndex(0);
  };

  const nextSlide = () => {
    if (!selectedProject.slides) return;
    setSlideIndex((prev) => (prev + 1) % selectedProject.slides.length);
  };

  const prevSlide = () => {
    if (!selectedProject.slides) return;
    setSlideIndex((prev) =>
      prev === 0 ? selectedProject.slides.length - 1 : prev - 1
    );
  };

  return (
    <section id="projects" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 space-y-12">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400">
          Selected Works (06)
        </span>
        <h2 className="font-serif-editorial text-4xl sm:text-5xl font-semibold text-stone-900 dark:text-stone-100">
          Project Scrapbook
        </h2>
        <p className="text-sm text-stone-600 dark:text-stone-400">
          Select any card below to inspect how it was built or launch the live application.
        </p>
      </div>

      {/* 6 Project Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projectsData.map((project) => {
          const { id, title, category, coverImage } = project;
          const isActive = selectedProject.id === id;

          return (
            <button
              key={id}
              onClick={() => handleSelectProject(project)}
              className={`group text-left bg-white dark:bg-stone-900 p-3.5 pb-5 rounded-xl border transition-all duration-200 cursor-pointer shadow-xs hover:-translate-y-1 ${
                isActive
                  ? "border-stone-900 dark:border-rose-400 ring-2 ring-stone-900/10 dark:ring-rose-400/20"
                  : "border-stone-300/80 dark:border-stone-800"
              }`}
            >
              <div className="overflow-hidden rounded-lg aspect-[16/10] bg-stone-100 dark:bg-stone-800 mb-3">
                <img
                  src={coverImage}
                  alt={title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-serif-editorial text-xl font-semibold text-stone-900 dark:text-stone-100">
                  {title}
                </h3>
                <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-700">
                  {category}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Interactive Showcase Viewer */}
      <div className="bg-white/95 dark:bg-stone-900/95 border border-stone-300 dark:border-stone-800 rounded-2xl p-6 sm:p-10 shadow-sm">
        {selectedProject.type === "carousel" ? (
          /* WESPEED: Large Centered Carousel + Bottom-Center Description */
          <div className="max-w-4xl mx-auto flex flex-col items-center text-center space-y-6">
            <span className="px-3.5 py-1 rounded-full text-xs border border-stone-400/70 dark:border-stone-700 text-stone-700 dark:text-stone-300">
              Enterprise App Showcase • {selectedProject.category}
            </span>

            <h3 className="font-serif-editorial text-3xl sm:text-4xl font-semibold text-stone-900 dark:text-stone-100">
              {selectedProject.title}
            </h3>

            {/* Carousel Frame */}
            <div className="relative w-full overflow-hidden rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-100 dark:bg-stone-800 shadow-md">
              <img
                src={selectedProject.slides[slideIndex].image}
                alt={selectedProject.slides[slideIndex].caption}
                className="w-full max-h-[460px] object-cover"
              />

              {/* Prev / Next Controls */}
              <button
                onClick={prevSlide}
                aria-label="Previous Slide"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 dark:bg-stone-900/90 border border-stone-300 dark:border-stone-700 text-stone-900 dark:text-white flex items-center justify-center shadow hover:scale-105 transition cursor-pointer"
              >
                ‹
              </button>
              <button
                onClick={nextSlide}
                aria-label="Next Slide"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 dark:bg-stone-900/90 border border-stone-300 dark:border-stone-700 text-stone-900 dark:text-white flex items-center justify-center shadow hover:scale-105 transition cursor-pointer"
              >
                ›
              </button>
            </div>

            {/* Slide Caption & Dots */}
            <div className="space-y-3">
              <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
                {selectedProject.slides[slideIndex].caption}
              </p>
              <div className="flex justify-center gap-2">
                {selectedProject.slides.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSlideIndex(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      slideIndex === idx
                        ? "w-6 bg-stone-900 dark:bg-rose-400"
                        : "w-2 bg-stone-300 dark:bg-stone-700"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Bottom-Center Description */}
            <div className="max-w-2xl space-y-3 pt-2">
              <p className="text-stone-700 dark:text-stone-300 text-sm sm:text-base leading-relaxed">
                {selectedProject.shortDesc}
              </p>
              <p className="text-stone-600 dark:text-stone-400 text-sm leading-relaxed">
                <strong className="text-stone-800 dark:text-stone-200">How it was built:</strong>{" "}
                {selectedProject.howItWasDone}
              </p>
              <div className="flex flex-wrap justify-center gap-2 pt-2">
                {selectedProject.tech.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full text-xs bg-[#efe3c8]/70 dark:bg-stone-800 text-stone-800 dark:text-stone-200 border border-stone-300/70 dark:border-stone-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ) : (

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Column: Clickable Card/Image opening the Web Project */}
            <div className="lg:col-span-6">
              <a
                href={selectedProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group block relative bg-[#faf7f2] dark:bg-stone-800 p-4 pb-6 rounded-xl border border-stone-300 dark:border-stone-700 shadow-md hover:shadow-lg transition"
              >
                <div className="overflow-hidden rounded-lg aspect-[16/10] bg-stone-200 dark:bg-stone-700">
                  <img
                    src={selectedProject.coverImage}
                    alt={`Open ${selectedProject.title}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-serif-editorial text-xl font-semibold text-stone-900 dark:text-stone-100">
                    {selectedProject.title}
                  </span>
                  <span className="px-3.5 py-1 rounded-full text-xs font-medium bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 group-hover:bg-rose-600 dark:group-hover:bg-rose-300 transition">
                    Visit Live Site ↗
                  </span>
                </div>
              </a>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <span className="inline-block px-3 py-1 rounded-full text-xs border border-stone-400/70 dark:border-stone-700 text-stone-700 dark:text-stone-300">
                {selectedProject.category}
              </span>

              <h3 className="font-serif-editorial text-3xl sm:text-4xl font-semibold text-stone-900 dark:text-stone-100">
                {selectedProject.title}
              </h3>

              <p className="text-stone-700 dark:text-stone-300 text-sm sm:text-base leading-relaxed">
                {selectedProject.shortDesc}
              </p>

              <div className="p-4 rounded-xl bg-[#faf7f2] dark:bg-stone-800/70 border border-stone-200 dark:border-stone-700 space-y-1.5">
                <h4 className="text-xs uppercase tracking-wider font-semibold text-stone-500 dark:text-stone-400">
                  How It Was Done
                </h4>
                <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                  {selectedProject.howItWasDone}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {selectedProject.tech.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full text-xs bg-[#efe3c8]/70 dark:bg-stone-800 text-stone-800 dark:text-stone-200 border border-stone-300/70 dark:border-stone-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}