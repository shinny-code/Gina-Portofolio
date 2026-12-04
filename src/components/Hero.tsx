import '../styling/Hero.css'
import profileImg from '../assets/profile.png';
import cvFile from '../assets/CV/CV-Sintani Gina Lestari.pdf';
import {motion} from "framer-motion"
import { TypeAnimation } from 'react-type-animation';

function Hero(){
    return(
        <section className="hero-section">
            <div className="hero-grid">
                <motion.div
                    initial = {{opacity:0, scale: 0.5}}
                    animate = {{opacity: 1, scale: 1}}
                    transition={{duration: 0.5}}
                    className='hero-content'
                >

                <h1 className="hero-heading">
                    <span className="hero-title">
                        Hello, I'm{" "}
                    </span>
                    <br/>

                    <span className="hero-animation">
                        <TypeAnimation
                        sequence={[
                            "Gina", 1000,
                            "Web Developer", 1000,
                            "Mobile Developer", 1000,
                            "UI/UX Designer", 1000,
                        ]}
                        wrapper="span"
                        speed={50}
                        repeat={Infinity}
                    />
                    </span>
                </h1>
                <p className="hero-text">
                    Technology and creativity go hand in hand. 
                    As a UI/UX Designer, Web Developer, and Mobile Developer, 
                    I strive to build digital experiences that are not only functional, 
                    but also aesthetic, intuitive, and impactful.
                </p>

                <div className="hero-buttons">
                    {/* Hire Me Button */}
                    <a href="#contact" className="btn-primary">
                        <span className="btn-primary-inner">
                            Hire Me
                        </span>
                    </a>

                    {/* Download CV Button */}
                    <a
                        href={cvFile}
                        download="CV-Sintani-Gina-Lestari.pdf"
                        className="btn-secondary"
                        aria-label="Download CV"
                    >
                        <span className="btn-secondary-inner">
                            Download CV UI/UX Designer
                        </span>
                    </a>
                </div>
                </motion.div>


                {/* ============ Foto Profile ========= */}

                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="foto-motion"
                    >
                    <div className="foto-img">
                        <img
                            src={profileImg}
                            alt="hero image"
                            className="foto-content"
                            width={400}
                            height={400}
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
export default Hero