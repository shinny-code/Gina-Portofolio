"use client"
import React, { useState } from "react"
import '../styling/Contact.css'
import { contactInfo } from "../data/contactData"

const Contact: React.FC = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [sent, setSent] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const subject = encodeURIComponent(`Portfolio inquiry from ${name || "a visitor"}`);
        const body = encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\n\n${message}`
        );

        window.location.href = `mailto:${contactInfo.email}?subject=${subject}&body=${body}`;
        setSent(true);
    };

    return (
        <section className="contact-section" id="contact">
            <div className="contact-container">
                <h2 className="contact-title">Contact Me</h2>
                <p className="contact-subtitle">
                    Got a project in mind, or just want to say hi? My inbox is always open.
                </p>

                <div className="contact-grid">
                    {/* ============ Contact Info ============ */}
                    <div className="contact-info">
                        <div className="contact-info-item">
                            <span className="contact-info-label">Email</span>
                            <a href={`mailto:${contactInfo.email}`} className="contact-info-value">
                                {contactInfo.email}
                            </a>
                        </div>

                        <div className="contact-info-item">
                            <span className="contact-info-label">Location</span>
                            <span className="contact-info-value">{contactInfo.location}</span>
                        </div>

                        <div className="contact-socials">
                            {contactInfo.socials.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="contact-social-link"
                                >
                                    {social.label}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* ============ Contact Form ============ */}
                    <form className="contact-form" onSubmit={handleSubmit}>
                        <input
                            type="text"
                            placeholder="Your name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                        <input
                            type="email"
                            placeholder="Your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <textarea
                            placeholder="Your message"
                            rows={5}
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            required
                        />
                        <button type="submit" className="contact-submit">
                            <span>Send Message</span>
                        </button>
                        {sent && (
                            <p className="contact-sent-note">
                                Your email app should now be open — thanks for reaching out! 💌
                            </p>
                        )}
                    </form>
                </div>
            </div>
        </section>
    )
}

export default Contact
