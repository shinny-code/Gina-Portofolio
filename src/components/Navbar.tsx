"use client";
import React, { useState, useEffect } from "react";
import NavLink from "../components/NavLink";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid";
import MenuOverlay from "../components/MenuOverlay";
import "../styling/Navbar.css"; 
import Logo from "../assets/logo.png"

interface NavLinkItem{
    title : string;
    path : string;
}

const navLinks: NavLinkItem[] = [
    {
        title : "About",
        path: "#about",
    },
    {
        title : "Skills",
        path: "#skills",
    },
    {
        title : "Projects",
        path: "#projects",
    },
    {
        title : "Contact",
        path: "#contact",
    },
];

const Navbar: React.FC = () => {
    const [navbarOpen, setNavbarOpen] = useState<boolean>(false);
    const [isVisible, setIsVisible] = useState<boolean>(true);
    const [lastScrollY, setLastScrollY] = useState<number>(0);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            if (currentScrollY > lastScrollY && currentScrollY > 100) {
                // Scrolling down
                setIsVisible(false);
            } else {
                // Scrolling up
                setIsVisible(true);
            }

            setLastScrollY(currentScrollY);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [lastScrollY]);

    return (
        <nav className={`navbar-container ${isVisible ? "navbar-visible" : "navbar-hidden"}`}>
        <div className="navbar-wrapper">
            <img
                src={Logo}
                alt="hero image"
                className="logo-content"
                width={50}
                height={50}
            />

            {/* Mobile Menu Button */}
            <div className="mobile-menu">
            {!navbarOpen ? (
                <button
                onClick={() => setNavbarOpen(true)}
                className="menu-button"
                >
                <Bars3Icon className="icon-size" />
                </button>
            ) : (
                <button
                onClick={() => setNavbarOpen(false)}
                className="menu-button"
                >
                <XMarkIcon className="icon-size" />
                </button>
            )}
            </div>

            {/* Desktop Menu */}
            <div className="desktop-menu">
            <ul className="nav-list">
                {navLinks.map((link, index) => (
                <li key={index}>
                    <NavLink href={link.path} title={link.title} />
                </li>
                ))}
            </ul>
            </div>
        </div>

        {/* Mobile Overlay */}
        {navbarOpen ? <MenuOverlay links={navLinks} /> : null}
        </nav>
    );
};

export default Navbar;