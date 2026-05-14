import avatar1 from "../assets/images/avatar-noah.webp";
import cover1 from "../assets/images/cover-noah.webp";

import avatar2 from "../assets/images/avatar-emma.webp";
import cover2 from "../assets/images/cover-emma.webp";

import avatar3 from "../assets/images/avatar-liam.webp";
import cover3 from "../assets/images/cover-liam.webp";

import avatar4 from "../assets/images/avatar-olivia.webp";
import cover4 from "../assets/images/cover-olivia.webp";

const usersData = [
    {
        id: 1,
        name: "Noah Thompson",
        role: "Product Designer who focuses on simplicity & usability.",
        likes: "72.9K",
        posts: "828",
        views: "342.9K",
        avatar: avatar1,
        cover: cover1,
        followed: false
    },
    {
        id: 2,
        name: "Emma Johnson",
        role: "Frontend Developer crafting responsive web experiences.",
        likes: "54.2K",
        posts: "412",
        views: "210.5K",
        avatar: avatar2,
        cover: cover2,
        followed: true
    },
    {
        id: 3,
        name: "Liam Anderson",
        role: "Full Stack Developer working with MERN stack.",
        likes: "89.1K",
        posts: "1021",
        views: "500.3K",
        avatar: avatar3,
        cover: cover3,
        followed: false
    },
    {
        id: 4,
        name: "Olivia Brown",
        role: "UI/UX Designer creating modern and clean interfaces.",
        likes: "61.7K",
        posts: "673",
        views: "289.4K",
        avatar: avatar4,
        cover: cover4,
        followed: true
    }
];

export default usersData