
import movies from "../components/images/Disney Clone.png";
import hrm from "../components/images/hrm-dashbord.png";
import linkedin from "../components/images/linkedin.png";
import turner from "../components/images/john-turner-watches.png";
import countries from "../components/images/countries.png"
import ticket from "../components/images/ticket generator.png";

export const PersonalProjects = [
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