import { Navigate } from "react-router-dom";
import { projects } from "../../data/projectsData";
import ProjectDetailLayout from "./ProjectDetailLayout";

const EchoV2 = () => {
    const project = projects.find((item) => item.slug === "echo-app-version-2");

    if (!project) {
        return <Navigate to="/" replace />;
    }

    return (
        <ProjectDetailLayout project={project}>
            <section className="project-detail__overview" aria-labelledby="echo-v2-overview">
                <h2 id="echo-v2-overview">Echo App Version 2</h2>
                <figure className="project-detail__image">
                    <img src={project.image} alt={`${project.title} project preview`} />
                </figure>
                <a
                    className="project-detail__prototype-link"
                    href="https://www.figma.com/proto/LAM3KZ7MSXZVTt9tSD9oH8/ECHO?node-id=666-337&t=6ooi5Tpg4p9I8Ncc-1"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    View prototype in Figma
                </a>
            </section>
        </ProjectDetailLayout>
    );
};

export default EchoV2;
