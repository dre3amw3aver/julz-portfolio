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