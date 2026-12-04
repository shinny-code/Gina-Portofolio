import { Navigate } from "react-router-dom";
import { projects } from "../../data/projectsData";
import ProjectDetailLayout from "./ProjectDetailLayout";
import entre from "../../assets/Growsistant/entre.png";
import prototype from "../../assets/Growsistant/Website.png";

const GrowsistantDetail = () => {
    const project = projects.find((item) => item.slug === "growsistant-web");

    if (!project) {
        return <Navigate to="/" replace />;
    }

    return (
        <ProjectDetailLayout project={project}>
            <section className="project-detail__overview" aria-labelledby="growsistant-overview">
                <p className="project-detail__eyebrow">ABOUT</p>
                <h2 id="growsistant-overview">GROWSISTANT – Web Application</h2>

                <section aria-labelledby="growsistant-empathize">
                    <h3 id="growsistant-empathize">Empathize – Understanding the Users</h3>
                    <p>Understanding the challenges of urban gardening.
                        Urban gardening provides an opportunity for people to grow plants at home, even with limited space. However, maintaining healthy plants requires regular monitoring and proper care.
                    </p>
                    <strong>Key Challenges</strong>
                    <ul>
                        <li>Limited space for traditional gardening.</li>
                        <li>Difficulty maintaining consistent soil moisture.</li>
                        <li>The need to monitor environmental conditions such as temperature, humidity, and light intensity.</li>
                        <li>Time and effort required for regular plant maintenance.</li>
                    </ul>

                    <strong>User Needs</strong>
                    <ul>
                        <li>A compact gardening solution suitable for urban living.</li>
                        <li>Easier access to plant condition information.</li>
                        <li>More convenient ways to monitor and maintain plants.</li>
                        <li>Support for automated plant care.</li>
                    </ul>
                </section>  

                <section aria-labelledby="growsistant-define">
                    <h3 id="growsistant-define">Define – Problem Statement</h3>
                    <p>Identifying the main problem in maintaining urban gardens.</p>
                    <p>People living in urban environments need a practical way to maintain their plants despite limited space and time.</p>
                    <strong>Problem Statement</strong>

                    <blockquote>How might we make plant monitoring and maintenance easier for urban households through an accessible and automated gardening system?</blockquote>

                    <strong>Design Focus</strong>
                    <ul>
                        <li>Simplifying plant condition monitoring.</li>
                        <li>Reducing repetitive manual gardening tasks.</li>
                        <li>Supporting more efficient plant maintenance.</li>
                        <li>Integrating monitoring and control into one system.</li>
                    </ul>
                </section>

                <section aria-labelledby="growsistant-ideate">
                    <h3 id="growsistant-ideate">Ideate – Exploring Possible Solutions</h3>
                    <p>Exploring technology-driven solutions for smarter gardening.</p>
                    <p>We developed the concept of an IoT-based gardening system that combines environmental monitoring, automated plant care, and mobile application control.</p>
                    <strong>Proposed Solutions</strong>

                    <ul>
                        <li>Soil Monitoring: Measure soil moisture to understand watering needs.</li>
                        <li>Environmental Monitoring: Track temperature, humidity, and light intensity.</li>
                        <li>Automatic Irrigation: Activate the water pump based on soil moisture conditions.</li>
                        <li>Automated Lighting: Control grow lights to support plant growth.</li>
                        <li>Mobile Monitoring: Display real-time plant conditions through a mobile dashboard.</li>
                    </ul>

                    <img
                        className="project-detail__pain-image"
                        src={entre}
                        alt="Showing IoT"
                    />
                </section>

                <section aria-labelledby="growsistant-prototype">
                    <h3 id="growsistant-prototype">Prototype – Bringing Ideas to Life</h3>
                    <p>Turning the concept into an integrated IoT gardening system.</p>
                    <p>I designed the mobile application to provide a clear overview of plant conditions while making device controls easy to understand and access.</p>
                    <strong>Design Focus</strong>

                    <ul>
                        <li>Dashboard Design: Prioritize essential sensor information through a structured monitoring interface.</li>
                        <li>Data Visualization: Present environmental readings in an easy-to-understand format.</li>
                        <li>Device Controls: Provide clear interactions for automatic and manual operations.</li>
                        <li>Responsive Interactions: Ensure important actions are easy to access and understand.</li>
                    </ul>

                    <img
                        className="project-detail__pain-image"
                        src={prototype}
                        alt="Showing Website"
                    />

                    <a
                        className="project-detail__prototype-link"
                        href="https://growsistant.vercel.app/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        View prototype in Website
                    </a>

                </section>

                <section aria-labelledby="growsistant-test">
                    <h3 id="growsistant-test">Test – Evaluating the Experience</h3>
                </section>
            </section>
        </ProjectDetailLayout>
    );
};

export default GrowsistantDetail;
