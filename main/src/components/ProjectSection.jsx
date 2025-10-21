import { projectItem } from "../constants";

function ProjectSection() {
  return (
    <section id="projects" className="bg-[#222222]">
      <div className="container py-[55px]">
        <h2 className="text-center text-3xl mb-12">Lahiyələrimiz</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projectItem.map((project, index) => (
            <div
              key={index}
              className="relative overflow-hidden group rounded-lg"
            >
              <img
                src={project.image}
                alt="Project"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute  inset-0 flex items-center justify-center bg-[rgba(0,0,0,0.6)] bg-opacity-20 transform translate-y-full group-hover:translate-y-0 transition-all duration-500">
                <p className="text-center text-lg px-4">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProjectSection;
