import { useState, useMemo } from "react";
import { skillsData } from "../data/portfolioData";

export default function About() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Frontend", "Mobile", "Backend", "Database", "Low-Code", "Design"];

  const filteredSkills = useMemo(() => {
    if (selectedCategory === "All") return skillsData;
    return skillsData.filter((skill) => skill.category === selectedCategory);
  }, [selectedCategory]);