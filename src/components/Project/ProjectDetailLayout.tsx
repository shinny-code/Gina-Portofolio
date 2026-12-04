import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import type { Project } from "../../data/projectsData";
import "../../styling/ProjectDetail.css";

interface ProjectDetailLayoutProps {
    project: Project;
    children: ReactNode;
}

const ProjectDetailLayout = ({ project, children }: ProjectDetailLayoutProps) => (
    <main className="project-detail">
        <div className="project-detail__container">
            <Link to="/#projects" className="project-detail__back">
                <span aria-hidden="true">←</span> Back to portfolio
            </Link>

            <header className="project-detail__header">
                <p className="project-detail__eyebrow">PROJECT CASE STUDY</p>
                <h1>{project.title}</h1>
                <p className="project-detail__description">
                    {project.description.trim()}
                </p>

                {project.tags && project.tags.length > 0 && (
                    <ul className="project-detail__tags" aria-label="Project tools and type">
                        {project.tags.map((tag) => (
                            <li key={tag}>{tag}</li>
                        ))}
                    </ul>
                )}
            </header>

            {children}
        </div>
    </main>
);

export default ProjectDetailLayout;
