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