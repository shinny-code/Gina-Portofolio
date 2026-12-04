import { Navigate, useParams } from "react-router-dom";
import { projects } from "../data/projectsData";
import ProjectDetailLayout from "./Project/ProjectDetailLayout";

const ProjectDetailPage = () => {
    const { slug } = useParams();
    const project = projects.find((item) => item.slug === slug);

    if (!project) {
        return <Navigate to="/" replace />;
    }

    return (
        <ProjectDetailLayout project={project}>
            <section className="project-detail__overview" aria-labelledby="project-overview">
                <p className="project-detail__eyebrow">OVERVIEW</p>
                <h2 id="project-overview">About the project</h2>
                <figure className="project-detail__image">
                    <img src={project.image} alt={`${project.title} project preview`} />
                </figure>
                <p>{project.description.trim()}</p>
            </section>
        </ProjectDetailLayout>
    );
};

export default ProjectDetailPage;
