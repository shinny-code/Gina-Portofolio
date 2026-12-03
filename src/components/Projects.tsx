"use client"
import React, { useState } from "react"
import '../styling/Project.css'
import colorSharp2 from "../assets/color-sharp2.png"
import ProjectCard from './ProjectCard'
import { projects, type ProjectCategory } from "../data/projectsData"

const CATEGORIES: { id: ProjectCategory; label: string }[] = [
    { id: "uiux", label: "UI/UX Designer" },
    { id: "web", label: "Web Developer" },
    { id: "mobile", label: "Front-End Mobile Developer" },
]

const Projects: React.FC = () => {
    const [activeTab, setActiveTab] = useState<ProjectCategory>("uiux");

    const filteredProjects = projects.filter((p) => p.category === activeTab);

    return (
        <section className="project" id="projects">
            <div className="project-container">
                <h2>Projects</h2>
                <p>Here are some of my projects that I have worked on.</p>

                <div className="project-tabs" role="tablist">
                    {CATEGORIES.map((cat) => (
                        <button
                            key={cat.id}
                            role="tab"
                            aria-selected={activeTab === cat.id}
                            className={`project-tab ${activeTab === cat.id ? "project-tab--active" : ""}`}
                            onClick={() => setActiveTab(cat.id)}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>

                <div className="project-grid">
                    {filteredProjects.length > 0 ? (
                        filteredProjects.map((proj) => (
                            <ProjectCard key={proj.title} {...proj} />
                        ))
                    ) : (
                        <p className="project-empty">
                            No projects here yet — stay tuned!
                        </p>
                    )}
                </div>
            </div>

            <img className="background-image-right" src={colorSharp2} alt="" />
        </section>
    )
}

export default Projects
