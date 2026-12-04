import { Navigate } from "react-router-dom";
import { projects } from "../../data/projectsData";
import ProjectDetailLayout from "./ProjectDetailLayout";
import painPoint from "../../assets/Echo/painPoint.png";
import empathyMap from "../../assets/Echo/empathyMap.png";
import affinityDiagram from "../../assets/Echo/affinityMap.png";
import crazy1 from "../../assets/Echo/crazy1.png";
import crazy2 from "../../assets/Echo/crazy2.png";
import wireframe from "../../assets/Echo/wireframe.png";
import prototype from "../../assets/Echo/prototype.png";



const EchoDetail = () => {
    const project = projects.find((item) => item.slug === "echo-app-version-1");

    if (!project) {
        return <Navigate to="/" replace />;
    }

    return (
        <ProjectDetailLayout project={project}>
            <section className="project-detail__overview" aria-labelledby="echo-overview">
                <p className="project-detail__eyebrow">ABOUT</p>
                <h2 id="echo-overview">ECHO APP – Design Thinking Process</h2>

                <section aria-labelledby="echo-empathize">
                    <h3 id="echo-empathize">Empathize – Understanding the Users</h3>
                    
                    <p>
                        Understanding the challenges faced by volunteers and communities.
                        To understand the needs of potential users, we conducted surveys and interviews with volunteers and beneficiaries.
                        The survey involved 52 respondents aged 18–23, while interviews were conducted with five active volunteers and five beneficiaries.
                    </p>
        
                    <h4>Research Findings</h4>
                    <ul>
                        <li>Finding reliable information about volunteering opportunities can be difficult.</li>
                        <li>Volunteer activities are not always widely promoted.</li>
                        <li>
                            People need an easier way to connect with communities that require support.
                        </li>
                    </ul>
                    <p>
                        <strong>Research Insight</strong> <br/> 42% of respondents expected the platform to make finding volunteer opportunities easier.
                    </p>
                </section>

                <section aria-labelledby="echo-define">
                    <h3 id="echo-define">Define – Problem Statement</h3>
                    <p>
                        Identifying the main problems based on user research.
                        After collecting survey and interview responses, we analyzed the findings to understand the main challenges faced by volunteers and communities.
                    </p>
    
                    <h4>Key Problems</h4>
                    <ul>
                        <li>Limited information about available volunteering opportunities.</li>
                        <li>Difficulty finding volunteer activities that match personal interests and preferences.</li>
                        <li>Organizations struggle to spread information and find suitable volunteers.</li>
                        <li>Communities may take longer to receive the support they need.</li>
                    </ul>

                    <h4 id="pijak-prototype">Problem Statement</h4>
                    <blockquote>
                        How might we make it easier for volunteers to find opportunities, help organizations connect with the right people, and support communities in need?
                    </blockquote>

                    <img
                        className="project-detail__pain-image"
                        src={painPoint}
                        alt="Paint Points"
                    />
                    <p className="project-detail__caption">Pain Points</p>

                    <img
                        className="project-detail__pain-image"
                        src={affinityDiagram}
                        alt="Affinity Diagram"
                    />

                    <p className="project-detail__caption">Affinity Diagram</p>

                    <img
                        className="project-detail__pain-image"
                        src={empathyMap}
                        alt="Empathy Map"
                    />
                    <p className="project-detail__caption">Empathy Map</p>
                </section>


                <section aria-labelledby="echo-Ideate">
                    <h3 id="echo-Ideate">Ideate – Exploring Possible Solutions</h3>
                    <table className="w-full border-collapse text-left text-white">
                        <thead>
                            <tr className="border-b border-white">
                            <th className="w-[55%] px-3 py-4 text-xl font-semibold">
                                How Might We
                            </th>
                            <th className="w-[45%] px-3 py-4 text-xl font-semibold">
                                Proposed Solution
                            </th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr className="border-b border-white">
                            <td className="px-3 py-4">
                                How might we make volunteer information easier to find?
                            </td>
                            <td className="px-3 py-4">
                                Calendar, location and category filters
                            </td>
                            </tr>

                            <tr className="border-b border-white">
                            <td className="px-3 py-4">
                                How might we help organizations find the right volunteers?
                            </td>
                            <td className="px-3 py-4">
                                Create Volunteer & Join Volunteer
                            </td>
                            </tr>

                            <tr>
                            <td className="px-3 py-4">
                                How might we increase awareness of volunteering?
                            </td>
                            <td className="px-3 py-4">
                                Top News & Community Impact
                            </td>
                            </tr>
                        </tbody>
                        </table>

                        <p>Exploring solutions to connect volunteers, organizations, and communities. Based on the identified problems, we developed several solutions through How Might We questions and solution mapping.</p>

                        <p><strong>Proposed Features</strong></p>

                        <ul>
                            <li>Volunteer Calendar: Help users discover activities based on available dates.</li>
                            <li>Location & Category Filters: Make it easier to find opportunities based on user preferences.</li>
                            <li>Create Volunteer: Allow organizations to publish volunteering opportunities.</li>
                            <li>Join Volunteer: Enable users to register for available activities.</li>
                            <li>Top News: Share information and updates about volunteering.</li>
                            <li>Community Impact: Show the positive impact of volunteer participation.</li>
                        </ul>
                </section>

                <section aria-labelledby="echo-Prototype">
                    <h3 id="echo-Prototype">Prototype – Bringing the Ideas to Life</h3>
                    <p>Transforming ideas into an interactive mobile application. Using Figma, I led the UI/UX design process to translate the proposed solutions into an interactive mobile application. The design focused on simplifying the process of discovering volunteer opportunities, registering for activities, and allowing organizations to create volunteering events.</p>

                    <p><strong>Design Focus</strong></p>
                    <ul>
                        <li>Intuitive navigation and clear information structure.</li>
                        <li>Volunteer discovery through calendar and category filters.</li>
                        <li>Simple registration and activity management.</li>
                        <li>Consistent visual design through a dedicated design system.</li>
                    </ul>


                    <div className="sketch-gallery">
                        <img
                            className="project-detail__crazy-image"
                            src={crazy1}
                            alt="Crazy 8s - Pain Points"
                        />
                        <img
                            className="project-detail__crazy-image"
                            src={crazy2}
                            alt="Crazy 8s - Affinity Diagram"
                        />
                    </div>
                    <p className="project-detail__caption">Crazy 8</p>

                    <img
                        className="project-detail__wireframe-image"
                        src={wireframe}
                        alt="Wireframe - Volunteer Discovery"
                    />

                    <p className="project-detail__caption">Wireframe</p>


                    <figure className="project-detail__image">
                        <img
                        src={prototype}
                        alt="Prototype - Volunteer Discovery"
                    />
                    </figure>
                    <a
                        className="project-detail__prototype-link"
                        href="https://www.figma.com/proto/hLbUKgTZFDY92yqj4wcj5U/GEMASTIK-REVISI?page-id=0%3A1&node-id=87-5566&viewport=589%2C272%2C0.14&t=YmTp9hCZDJZ80y23-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=87%3A5566"
                        target="_blank"
                        rel="noopener noreferrer"   
                    >
                        View prototype in Figma
                    </a>

                </section>

                <section aria-labelledby="echo-test">
                    <h3 id="echo-test">Test – Evaluating the User Experience</h3>

                    <p>Evaluating the usability and overall user experience of Echo.</p>
                    <p>We conducted heuristic evaluation and usability testing to identify usability issues and understand how users interacted with the prototype.</p>
                    <p>Users were given several tasks, including:</p>
                    <ul>
                        <li>Creating an account and logging in.</li>
                        <li>Finding and joining volunteer activities.</li>
                        <li>Exploring activities through the calendar.</li>
                        <li>Viewing their profile and activity history.</li>
                        <li>Creating and publishing volunteer opportunities.</li>
                    </ul>

                    <p>Testing Results</p>
                    <ul>
                        <li>90% of testers were satisfied with the overall concept and experience.</li>
                        <li>70% understood the features without additional guidance.</li>
                        <li>70% completed all testing scenarios without moderator assistance.</li>
                        <li>30% experienced misclicks when trying to register for volunteer activities.</li>
                    </ul>

                    <blockquote>The feedback helped identify areas that needed improvement in navigation, interface clarity, and feature accessibility.</blockquote>
                </section>


                
            </section>
        </ProjectDetailLayout>
    );
};

export default EchoDetail;
