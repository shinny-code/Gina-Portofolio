"use client"
import React from "react"
import AboutImg from "../assets/about-foto.png"
import '../styling/About.css'

/**
 * 3 kartu highlight singkat di bawah bio.
 * Gampang diedit: tinggal ganti title/desc di bawah ini.
 */
const highlights = [
    {
        title: "UI/UX Design",
        desc: "Merancang tampilan yang rapi, mudah dipakai, dan enak dilihat.",
    },
    {
        title: "Web Developer",
        desc: "Mengubah desain jadi web yang fungsional dengan HTML, CSS, & React.",
    },
    {
        title: "Front-End Mobile Development",
        desc: "Membangun aplikasi mobile dengan Kotlin & Flutter.",
    },
];

const About: React.FC = () => {
    return (
        <section className="about-section" id="about">
            <div className="about-container">
                <div className="about-left">
                    <div className="line-vertical"></div>
                    <img
                        src={AboutImg}
                        width={230}
                        height={300}
                        className="style-img"
                        alt="About Image"
                    />
                </div>

                <div className="about-right">
                    <h2 className="title-about">About Me</h2>

                    <div className="about-content">
                        <div className="description-about">
                            <div className="about-desc">
                                <h3 className="description">
                                    I am a Computer Science student specializing in Software Engineering at Bina Nusantara University
                                    with a passion for web development, front end applications, and UI/UX design.
                                    I believe that technology and design should go hand in hand to create functional and aesthetic digital experiences.
                                    <br /> <br />With experience in various technology competitions and organizations, I am used to working in dynamic teams,
                                    leading innovative projects, and honing my communication and problem-solving skills.
                                    Moreover, art is a part of my life-my hobby of sketching helps me in creating more creative and characterful designs.
                                    <br /><br />✨ Code meets Creativity! ✨
                                </h3>
                            </div>
                        </div>
                    </div>

                    <div className="about-highlights">
                        {highlights.map((item) => (
                            <div className="about-highlight-card" key={item.title}>
                                <h4>{item.title}</h4>
                                <p>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About
