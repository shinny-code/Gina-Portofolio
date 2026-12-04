import echoApp2 from "../assets/echo2.png";
import echoApp1 from "../assets/echo1.png";
import pijakApp from "../assets/pijak.png";
// import buddyApp from "../assets/buddy.png";
// import compwasteApp from "../assets/compwaste.png";
import growsistantWeb from "../assets/Growsistant.png";
// import scareApp from "../assets/scare.png";

export type ProjectCategory = "uiux" | "web" | "mobile";

export interface Project {
    title: string;
    description: string;
    image: string;
    category: ProjectCategory;
    /** opsional: teknologi/tools yang dipakai */
    tags?: string[];
    /** opsional: link ke Figma / live demo / GitHub */
    link?: string;
    /** opsional: slug untuk halaman detail project di website */
    slug?: string;
}

export const projects: Project[] = [
    {
        title: "Pijak App",
        description: "     Pijak is a project focused on creating a more inclusive and accessible experience for people with different mobility needs. The application helps users find places and routes with accessibility information, allowing them to make more informed decisions before visiting a destination.",
        image: pijakApp,
        category: "uiux",
        tags: ["Figma", "UI/UX", "Mobile"],
        slug: "pijak",
    },

    {
        title: "Echo App Version 1",
        description: "Echo is a volunteer platform built for the PKM-KC and GEMASTIK competitions, designed as a Volunteer for Each Other  app connecting volunteers, organizations, and communities in need of support.",
        image: echoApp1,
        category: "uiux",
        tags: ["Figma", "UI/UX", "Mobile"],
        slug: "echo-app-version-1",
    },

    {
        title: "Echo App Version 2",
        description: "Echo is a volunteer platform built for the PKM-KC and GEMASTIK competitions, designed as a Volunteer for Each Other  app connecting volunteers, organizations, and communities in need of support.",
        image: echoApp2,
        category: "uiux",
        tags: ["Figma", "UI/UX", "Mobile"],
        slug: "echo-app-version-2",
    },

    // {
    //     title: "Buy Buddy App",
    //     description: " BUYBUDDY is a mobile-based application designed to make daily grocery shopping easier, more efficient, and better organized for users of all backgrounds. The app focuses on optimizing shopping collaboration, saving time, minimizing purchase errors, and supporting smarter household budgeting.",
    //     image: buddyApp,
    //     category: "uiux",
    //     tags: ["Figma", "UI/UX", "Mobile"],
    //     link: "#",
    // },

    // {
    //     title: "Compwaste App",
    //     description: "CompWaste is a digital solution developed to tackle food waste while promoting a circular economy by transforming excess or leftover food into useful products. The app empowers users not only to manage food surplus more responsibly but also to contribute to sustainability efforts in their community.",
    //     image: compwasteApp,
    //     category: "uiux",
    //     tags: ["Figma", "UI/UX", "Mobile"],
    //     link: "#",
    // },

    // {
    //     title: "S-Care",
    //     description: "S-Care is an AI-powered mobile app that helps women aged 16–35 quickly analyze their skin condition through a face scanner and get personalized skincare recommendations based on skin type, needs, and budget, all supported by partnerships with skincare brands and delivery services.",
    //     image: scareApp,
    //     category: "uiux",
    //     tags: ["Figma", "UI/UX", "Mobile"],
    //     link: "#",
    // },

    {
        title: "Growsistant Web",
        description: "Growsistant is a web-based application designed to help users manage their gardening activities and connect with other plant enthusiasts in their community.",
        image: growsistantWeb,
        category: "uiux",
        tags: ["Figma", "UI/UX", "Website"],
        slug: "growsistant-web",
    },
];
