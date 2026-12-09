import { useState } from "react";
import { projectsData } from "../data/portfolioData";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(projectsData[0]);
  const [slideIndex, setSlideIndex] = useState(0);

  const handleSelectProject = (project) => {
    setSelectedProject(project);
    setSlideIndex(0);
  };

  