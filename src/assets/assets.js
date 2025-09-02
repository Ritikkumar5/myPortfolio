import { FaCode,FaDatabase,FaDesktop,FaMobile,FaReact,FaRProject, FaSchool } from "react-icons/fa";
import profileImg from '../assets/Rk.jpg'
import { FaProjectDiagram } from "react-icons/fa";
import {  FaMicrochip } from "react-icons/fa6";
import { VscBeaker, VscDatabase } from "react-icons/vsc";


export const assets = {
    profileImg,
}

export const navMenu = ['home','work','skills','about','contact']

export const skillsData=[
    {
        icon:FaMicrochip,
        title:'Backend',
        technoloies:['Node.js','MongoDB','Express.js']

    },
    {
        icon:FaReact,
        title:'Frontend',
        technoloies:['React','Html','Css','Tailwindcss']

    },
    {
        icon:FaDatabase,
        title:'Database',
        technoloies:['MongoDB','Mongoose']

    },
    {
        icon:FaCode,
        title:'DevOps',
        technoloies:['Git','Github','CI/CD']

    },
    {
        icon:VscBeaker,
        title:'Testing & Tools',
        technoloies:['Postman','Thunder Client ']

    },
]

export const projectData=[
   {
    title: "Prescripto",
    description:"A healthcare appointment booking system with secure authentication, doctor management, and real-time availability.",
    image:"https://media.istockphoto.com/id/1255427248/photo/man-in-video-conference-with-doctor.webp?a=1&b=1&s=612x612&w=0&k=20&c=3D47WxsprZU5SjJeytMWYxkntY96W4oS4OSzyx3nWLM=",
    tech: ["React", "Node.js", "MongoDB", "Express"],
},

{
    title: "QuickBlog",
    description:"A modern blogging platform with rich text editor, user authentication, and real-time CRUD operations.",
    image:"https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=500&auto=format&fit=crop&q=60",
    tech: ["React", "TailwindCSS", "Node.js", "MongoDB"]
},

{
    title: "WeatherApp",
    description:"A responsive weather application providing real-time updates and voice-controlled interaction for a hands-free user experience.",
    image:"https://images.unsplash.com/photo-1501973801540-537f08ccae7b?w=500&auto=format&fit=crop&q=60",
    tech: ["Javascript", "OpenWeather API","OpenSpeech API", "CSS"],
},
{
    title: "Portfolio",
    description:"A personal portfolio website showcasing projects, skills, and achievements with smooth animations and responsive design.",
    image:"https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500&auto=format&fit=crop&q=60",
    tech: ["React", "TailwindCSS"]
}


]

export const profileData=[
    {
        icon:FaCode,
        title:'Language',
        techologies:['C','C++','Javascript','React','Tailwindcss']
    },
    {
        icon:FaSchool,
        title:'Education',
        techologies:['B.Tech in Electronics and Communication(IIIT-Ranchi)']
    },
    {
        icon:FaProjectDiagram,
        title:'Projects',
        techologies:['Built more than 10 projects']
    },

]