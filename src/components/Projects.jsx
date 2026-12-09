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