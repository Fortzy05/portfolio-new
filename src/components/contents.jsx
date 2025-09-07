import movies from "./images/Disney Clone.png";
import hrm from "./images/hrm-dashbord.png";
import linkedin from "./images/linkedin.png";
import turner from "./images/john-turner-watches.png";
import countries from "./images/countries.png"
import ticket from "./images/ticket generator.png";

// links import
import {
  FaEnvelope,
  FaInstagram,
  FaTwitterSquare,
  FaGithubSquare,
  FaLinkedin,
  FaMedium,
  FaCode,
} from "react-icons/fa";

const FullstackContent = [
  {
    content: "Building responsive Single-Page-Apps (SPA) & PWA in React.js",
  },
  {
    content: "Building SSR websites with Next.js",
  },
  {
    content: "Building responsive static websites using Next.js",
  },
  {
    content: "Building RESTful APIs in Nodejs",
  },
  {
    content: "Building beautifull wordpress websites in PHP",
  },
];

const Mobiledevelopment = [
  {
    content: "Building crossplatform applications in flutter and dart",
  },
  {
    content: "Building native android applications in React Native",
  },
  {
    content: "Designing mobile applications UI using adobe XD",
  },
  {
    content: "Intergrating android and web application with firebase",
  },
];

const CloudContent = [
  {
    content: "Experience of working on multiple cloud platforms",
  },
  {
    content:
      "Hosting and maintaining websites on virtual machine instances along with integration of databases",
  },
  {
    content:
      "Building CI/CD pipelines for automated testing & deployment using Github Actions and Heroku",
  },
];

const Experiences = [
  {
    company: "Kindlegate Foundation(Volunteer)",
    
    position: "Frontend Developer",
    dates: "April 2024 - Date",
    description:
      "Develop and maintain web applications using React.js, TailwindCSS, and other modern Frontend Frameworks to create dynamic and responsive user interfaces.",
  },
  {
    company: "Edline Technologies Limited",
    
    position: "Frontend Engineer",
    dates: "September 2022 - Date",
    description:
      "I Developed and maintained web applications using React.js to create dynamic and responsive user interfaces.",
  },
  {
    company: "Nebulous Solutions Limited",
    
    position: "Software Engineer",
    dates: "April 2022 - August 2022",
    description:
      "As E-commerce Manager at Nebulous Solutions, I developed a responsive e-commerce platform using modern web technologies, optimized user experience through A/B testing (15% conversion increase), and implemented SEO strategies to boost traffic and revenue by 25%.",
  },
];

const PersonalProjects = [
  {
    name: "Disney Clone",
    images: movies,
    description:
      "A fully responsive Disney+ clone built with React.js and integrated with the TMDB API for real-time movie content. Features include dynamic category-based listings, sleek UI, and Firebase for hosting and authentication.",
    link: "https://disney-2-0-clone-nextjs-14.vercel.app/",
  },
  {
    name: "E-commerce",
    images: turner,
    description:
      "An Ecommerce website built using Strapi and NextJs and GraphQl",
    link: "https://hng-stage2-task-kappa.vercel.app/",
  },
  // {
  //   name: "Meety",
  //   images: meety,
  //   description:
  //     "A google clone app made with webrtc and socket.io to video call.",
  //   link: "https://cause-shop-v-1-0.vercel.app/",
  // },
  // {
  //   name: "E-commerce Store",
  //   images: estaltech,
  //   description:
  //     "An ecommerce store to sell elecronics built using php and wordpress",
  //   link: "https://product-list-with-cart-ruby.vercel.app/",
  // },
  {
    name: "HRM Dashboard",
    images: hrm,
    description:
      "HRM Dashboard",
    link: "https://hrm-dashboard-mini-pi.vercel.app/",
  },

  {
    name: "LinkedIn Clone",
    images: linkedin,
    description:
      "A real-time LinkedIn-inspired social platform built using JavaScript and WebSockets. It features user authentication, live messaging, and a clean UI designed to simulate professional networking interactions.",
    link: "https://linkedin-clone-2-0-zycu.vercel.app/",
  },
  {
    name: "Conference Ticket Generator",
    images: ticket, 
    description:
      "A sleek and dynamic web app that allows users to generate customized conference tickets with ease. Built using React and TailwindCSS, the app features real-time form input, instant preview, and downloadable ticket generation for seamless event branding.",
    link: "https://conference-ticket-generator-jet.vercel.app/",
  },
 
   {
      name: "Countries",
      images: countries,
      description: "A countries listing web app built with nextjs",
      link: "https://github.com/Allan-1/Next-Countries",
    },

];

const Links = [
  {
    icons: FaCode,
    url: "/codes",
    name: "codes",
  },
  {
    icons: FaEnvelope,
    url: "mailto:omorodion.fortune@gmail.com",
    name: "mail",
  },
  {
    icons: FaInstagram,
    url: "https://www.instagram.com/amazing4tune/",
    name: "Instagram",
  },
  {
    icons: FaGithubSquare,
    url: "https://github.com/fortzy05",
    name: "Github",
  },
  {
    icons: FaLinkedin,
    url: "https://www.linkedin.com/in/fortune-omorodion/",
    name: "Linkedin",
  },
  {
    icons: FaTwitterSquare,
    url: "https://twitter.com/OmoFortunes",
    name: "Twitter",
  },
  {
    icons: FaMedium,
    url: "https://medium.com/@fortzy05",
    name: "Medium",
  },
];

export {
  FullstackContent,
  Mobiledevelopment,
  CloudContent,
  Experiences,
  PersonalProjects,
  Links,
};
