"use client"
import React, { useState, useTransition } from "react"
import '../styling/Skills.css'
import TabButton from "./TabButton"
import SkillBadge from "./SkillBadge"
import { hardSkills, softSkills, education } from "../data/skillsData"

type TabId = "skills" | "softSkills" | "education"

const Skills: React.FC = () => {
    const [tab, setTab] = useState<TabId>("skills");
    const [, startTransition] = useTransition();

    const handleTabChange = (id: TabId) => {
        startTransition(() => {
            setTab(id);
        });
    };

    return (
        <section className="skills-section" id="skills">
            <div className="skills-container">
                <h2 className="skills-title">Skills</h2>
                <p className="skills-subtitle">
                    A quick look at what I bring to the table.
                </p>

                <div className="tab-skills">
                    <div className="tab-buttons">
                        <TabButton
                            label="Hard Skills"
                            isActive={tab === "skills"}
                            onClick={() => handleTabChange("skills")}
                        />
                        <TabButton
                            label="Soft Skills"
                            isActive={tab === "softSkills"}
                            onClick={() => handleTabChange("softSkills")}
                        />
                        <TabButton
                            label="Education"
                            isActive={tab === "education"}
                            onClick={() => handleTabChange("education")}
                        />
                    </div>

                    <div className="tab-content">
                        {tab === "skills" && (
                            <div className="skills-categories">
                                {hardSkills.map((group) => (
                                    <div className="skills-category" key={group.category}>
                                        <h4 className="skills-category-title">{group.category}</h4>
                                        <ul className="list-skills">
                                            {group.skills.map((skill) => (
                                                <li key={skill.name}>
                                                    <SkillBadge {...skill} />
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        )}

                        {tab === "softSkills" && (
                            <ul className="softSkills-list">
                                {softSkills.map((skill) => (
                                    <li key={skill}>{skill}</li>
                                ))}
                            </ul>
                        )}

                        {tab === "education" && (
                            <ul className="edu-list">
                                {education.map((edu) => (
                                    <li key={edu}>{edu}</li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Skills
