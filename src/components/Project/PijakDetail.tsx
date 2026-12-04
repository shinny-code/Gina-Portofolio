import { Navigate } from "react-router-dom";
import painPijak from "../../assets/Pijak/painPoint.png";
import userFlow from "../../assets/Pijak/userFlow.png";
import { projects } from "../../data/projectsData";
import ProjectDetailLayout from "./ProjectDetailLayout";

const PijakDetail = () => {
    const project = projects.find((item) => item.slug === "pijak");

    if (!project) {
        return <Navigate to="/" replace />;
    }

    return (
        <ProjectDetailLayout project={project}>
            <section className="project-detail__overview" aria-labelledby="pijak-overview">
                <p className="project-detail__eyebrow">ABOUT</p>
                <h2 id="pijak-overview">PIJAK – Design Thinking Process</h2>

                <section aria-labelledby="pijak-empathize">
                    <h3 id="pijak-empathize">Empathize – Understanding the Users</h3>
                    <img
                        className="project-detail__pain-image"
                        src={painPijak}
                        alt="Research pain points for people navigating public spaces"
                    />
                    <p>
                        Understanding the diverse needs of people when navigating public
                        spaces. The research focused on how people with different mobility
                        needs experience public spaces, particularly around the Sudirman
                        area.
                    </p>
                    <p>
                        By exploring accessibility challenges and user needs, I aimed to
                        understand what makes a public space comfortable, safe, and
                        accessible for everyone.
                    </p>
                    <h4>Key Research Focus</h4>
                    <ul>
                        <li>Understanding challenges when navigating public spaces.</li>
                        <li>Identifying difficulties in finding accessible routes and facilities.</li>
                        <li>
                            Exploring the different needs of wheelchair users, elderly
                            individuals, and their companions.
                        </li>
                    </ul>
                    <p>
                        <strong>Target user:</strong> Accessibility-Seeking Leisure Walker
                    </p>
                </section>

                <section aria-labelledby="pijak-define">
                    <h3 id="pijak-define">Define – Problem Statement</h3>
                    <p>
                        Based on the research insights, users need a reliable way to
                        discover accessible routes and nearby public facilities when
                        exploring urban areas. The challenge is not only finding a
                        destination, but also understanding whether the surrounding
                        environment can accommodate their mobility needs.
                    </p>
                    <h4>Problem Statement</h4>
                    <blockquote>
                        For people with different mobility needs who want to find
                        accessible places to visit, our iOS app offers recommendations for
                        accessibility-friendly places around Sudirman. Unlike Google Maps
                        or Apple Maps, our app focuses on accessibility-specific
                        information, helping users understand whether a place is
                        comfortable and reachable based on their mobility needs.
                    </blockquote>
                    <h4>User Considerations</h4>
                    <ul>
                        <li>Wheelchair users need routes that accommodate their mobility requirements.</li>
                        <li>Elderly individuals may need convenient access to resting areas.</li>
                        <li>Companions need better information to support the people they accompany.</li>
                    </ul>
                </section>

                <section aria-labelledby="pijak-ideate">
                    <h3 id="pijak-ideate">Ideate – Exploring Possible Solutions</h3>
                    <p>
                        After identifying the core problems, I explored ways to help users
                        navigate public spaces with better accessibility awareness. The
                        main concept was a mobile app that combines accessible route
                        discovery with information about nearby public facilities.
                    </p>
                    <h4>Proposed Solutions</h4>
                    <ul>
                        <li>Accessible route mapping based on mobility considerations.</li>
                        <li>Discovery of accessible public facilities.</li>
                        <li>Navigation that supports different mobility needs.</li>
                        <li>Resting points as part of an accessible journey.</li>
                    </ul>
                    <img
                        className="project-detail__userFlow-image"
                        src={userFlow}
                        alt="Pijak app user flow diagram"
                    />
                    <p className="project-detail__caption">User flow diagram</p>
                </section>

                <section aria-labelledby="pijak-prototype">
                    <h3 id="pijak-prototype">Prototype – Bringing Ideas to Life</h3>
                    <blockquote>
                        Translating accessibility-focused ideas into an interactive
                        mobile experience.
                    </blockquote>
                    <p>
                        I transformed the proposed solutions into wireframes and
                        high-fidelity interface designs, focusing on making accessibility
                        information easy to discover and understand.
                    </p>
                    <p>
                        The prototype emphasized clear navigation, accessible route
                        information, and public facility discovery to support users
                        throughout their journey.
                    </p>
                    <h4>Design Focus</h4>
                    <ul>
                        <li>Clear and intuitive navigation.</li>
                        <li>Accessible route and facility information.</li>
                        <li>Consistent interface components.</li>
                        <li>User-friendly information presentation.</li>
                    </ul>
                    <figure className="project-detail__image">
                        <img src={project.image} alt={`${project.title} project preview`} />
                    </figure>
                    <a
                        className="project-detail__prototype-link"
                        href="https://www.figma.com/proto/i9wuOvgLjwu16CCwUtoYff/Shared_IOSDA_CBL_4?node-id=3501-824&t=4dvgepQXkXyjLjmC-1"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        View prototype in Figma
                    </a>
                </section>

                <section aria-labelledby="pijak-test">
                    <h3 id="pijak-test">Test – Evaluating the Experience</h3>
                    <p>
                        The PIJAK prototype was presented to Kotakita to gather feedback on
                        its accessibility approach and overall user experience.
                    </p>
                    <p>
                        The feedback highlighted the importance of making the application
                        more inclusive by considering a wider range of disabilities and
                        involving people with disabilities directly in the design process.
                    </p>
                    <h4>Key Feedback</h4>
                    <ul>
                        <li>Support different types of disabilities.</li>
                        <li>Allow users with different needs to explore together.</li>
                        <li>Consider virtual visits for inaccessible places.</li>
                        <li>Connect accessible routes with public transportation.</li>
                        <li>Involve people with disabilities in the design process.</li>
                    </ul>
                </section>
            </section>
        </ProjectDetailLayout>
    );
};

export default PijakDetail;
