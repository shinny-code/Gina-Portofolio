import React from "react";
import NavLink from "./NavLink";

// 1. Definisikan interface untuk struktur setiap link
interface LinkItem {
    path: string;
    title: string;
}

// 2. Definisikan interface untuk props komponen MenuOverlay
interface MenuOverlayProps {
    links: LinkItem[];
}

const MenuOverlay: React.FC<MenuOverlayProps> = ({ links }) => {
    return (
        <ul className="menu-overlay-list">
        {links.map((link, index) => (
            <li key={index}>
            <NavLink href={link.path} title={link.title} />
            </li>
        ))}
        </ul>
    );
};

export default MenuOverlay;