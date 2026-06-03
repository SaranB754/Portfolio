import project1 from "../assets/projects/carproject.png";
import project2 from "../assets/projects/caternet.png";

export const HERO_CONTENT = `Recent Computer Science graduate specializing in full-stack web development 
using React, Node.js, and MongoDB. Developed end-to-end applications with 
RESTful APIs, role-based authentication, and database optimization. 
Demonstrated expertise in component architecture, state management, and 
agile development practices. Seeking Junior Full Stack Developer position 
to contribute to scalable systems while mastering production-grade workflows. 
Ready for immediate onboarding—remote or on-site.`;

export const ABOUT_TEXT = `Full Stack Developer with hands-on experience designing and implementing 
production-grade web applications using React, Node.js, Express.js, and 
MongoDB. Specialized in building RESTful APIs, multi-user authentication systems, 
and data persistence layers. Proven track record developing features across 
frontend UI/UX and backend server logic, with proficiency in Git version control 
and collaborative development. Actively seeking opportunities to engineer 
scalable solutions, mentor in code quality practices, and deliver measurable 
business impact in dynamic technical environments.`;



export const PROJECTS = [
  {
    title: "Luxury Car Rental",
    image: project1,
    description:
      "Developed and deployed a full-stack car rental platform enabling users to browse inventory, check real-time availability, and complete secure online bookings. Implemented JWT-based authentication with bcrypt password hashing, a real-time availability calendar with booking conflict prevention, and integrated payment processing for seamless transactions. Built a responsive UI using React and Tailwind CSS, with a Node.js/Express backend and MongoDB handling inventory and booking management.",
    technologies: ["React","Tailwind CSS", "Node.js","Express.js", "MongoDB"],
    deployLink: "https://carrental-v1-frontend1.onrender.com",
  },
  {
    title: "CaterNet",
    image: project2,
    description:
      "Engineered a full-stack catering platform supporting customers, caterers, and employees with service discovery, availability tracking, and booking coordination. Implemented role-based dashboards, JWT authentication, real-time availability, and a review/rating system. Built a responsive React (Hooks, Context API) UI with Tailwind CSS, backed by a Node.js/Express REST API and MongoDB Atlas with optimized indexing and aggregation. Integrated Cloudinary for image handling and improved booking efficiency by 80% while supporting 50+ concurrent users with consistent data handling.",
    technologies: ["React","Tailwind CSS", "Node.js","Express.js", "MongoDB"],
    deployLink: "https://caternet-frontend.onrender.com",
  },
  
];

export const CONTACT = {
  phoneNo: "+91 7845477683",
  email: "saranbhaskar12@gmail.com",
  linkedin: "https://www.linkedin.com/in/saran-b-b33694296/", // Add your LinkedIn URL
  github: "https://github.com/SaranB754", // Add your GitHub URL
};
