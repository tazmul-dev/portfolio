import Link from "next/link";



const projects = [
  {
    id: 1,
    name: "Portfolio Website",
    image: "https://i.ibb.co/z5P7h7x/portfolio.jpg",
    description:
      "A modern personal portfolio website built with React and Tailwind CSS.",
  },

  {
    id: 2,
    name: "Task Management App",
    image: "https://i.ibb.co/x7cXLrL/task.jpg",
    description:
      "A task management application with authentication and CRUD features.",
  },

  {
    id: 3,
    name: "E-Commerce Website",
    image: "https://i.ibb.co/4f8j2Cq/ecommerce.jpg",
    description:
      "A full-stack e-commerce website with product management and cart system.",
  },
];

const ProjectsSection = () => {
  return (
    <section className="py-20 text-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My Projects
          </h2>

          <div className="w-24 h-1 bg-cyan-400 mx-auto rounded-full"></div>

          <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
            Here are some of my featured projects built using modern web
            technologies.
          </p>
        </div>

        {/* Project Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project) => (
            <div
              key={project.id}
              className="border border-slate-700 rounded-3xl overflow-hidden hover:border-cyan-400 transition duration-300 group"
            >

              {/* Project Image */}
              <div className="overflow-hidden">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-60 object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3">
                  {project.name}
                </h3>

                <p className="text-gray-400 mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Details Button */}
                <Link
                  href={'/'}
                  className="inline-block bg-cyan-500 hover:bg-cyan-600 px-5 py-3 rounded-xl font-semibold transition duration-300"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;