import logo from "../assets/comLogo.png";
const Experience = () => {
  const experiences = [
    {
      image: logo, // Add your company logo path here
      role: "Full Stack Web Development Intern",
      company: "Labmentix",
      description: "Engineered features across React frontend and Node.js/Express backend, improving delivery efficiency. Implemented RBAC and JWT authentication for secure multi-user systems. Optimized performance through bug fixes and audits, reducing critical issues. Collaborated with QA using Git workflows and code reviews to maintain high code quality.",
      technologies: ["HTML", "CSS", "JavaScript", "React", "Node.js", "MongoDB"]
    }
    // Add more experiences here as you gain them
  ];

  return (
  <div className="border-b border-neutral-900 pb-4">
    <h2 className="my-20 text-center text-4xl">Experience</h2>
    <div>
      {experiences.map((experience, index) => (
        <div key={index} className="mb-8 flex flex-wrap lg:justify-center">
          <div className="w-full lg:w-1/4">
            <img 
              src={experience.image} 
              alt={experience.company}
              className="mb-2 w-32 h-32 object-contain rounded-[15px]" 
            />
          </div>
          <div className="w-full max-w-xl lg:w-3/4">
            <h6 className="mb-2 font-semibold">
              {experience.role} -{" "}
              <span className="text-sm text-purple-500">
                {experience.company}
              </span>
            </h6>
            <p className="mb-4 text-neutral-400 text-justify leading-relaxed">
              {experience.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {experience.technologies.map((tech, techIndex) => (
                <span
                  key={techIndex}
                  className="rounded bg-neutral-900 px-2 py-1 text-sm font-medium text-purple-500"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);
};

export default Experience;