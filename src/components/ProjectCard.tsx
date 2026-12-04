import { Link } from "react-router-dom";
import type { Project } from "../data/projectsData";

const ProjectCard = ({ title, description, image, tags, link, slug }: Project) => {
    return (
        <div className="proj-card">
            <div className="proj-imgbx">
                <img src={image} alt={title} />
            </div>

            <div className="proj-body">
                <h4 className="proj-title">{title}</h4>
                <p className="proj-desc">{description}</p>

                {tags && tags.length > 0 && (
                    <div className="proj-tags">
                        {tags.map((tag) => (
                            <span key={tag} className="proj-tag">{tag}</span>
                        ))}
                    </div>
                )}

                {slug ? (
                    <Link to={`/projects/${slug}`} className="proj-link">
                        View Project →
                    </Link>
                ) : link && (
                    <a href={link} className="proj-link" target="_blank" rel="noopener noreferrer">
                        View Project →
                    </a>
                )}
            </div>
        </div>
    )
}

export default ProjectCard
