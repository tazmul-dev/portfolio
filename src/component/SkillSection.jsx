import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";

import {
  SiJavascript,
  SiTailwindcss,
  SiMongodb,
  SiExpress,
  SiFirebase,
  SiNextdotjs,
} from "react-icons/si";

const skillsData = {
  Frontend: [
    { name: "HTML5", icon: <FaHtml5 /> },
    { name: "CSS3", icon: <FaCss3Alt /> },
    { name: "JavaScript", icon: <SiJavascript /> },
    { name: "React.js", icon: <FaReact /> },
    { name: "Next.js", icon: <SiNextdotjs /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss /> },
  ],

  Backend: [
    { name: "Node.js", icon: <FaNodeJs /> },
    { name: "Express.js", icon: <SiExpress /> },
    { name: "MongoDB", icon: <SiMongodb /> },
    { name: "Firebase", icon: <SiFirebase /> },
  ],

  Tools: [
    { name: "Git", icon: <FaGitAlt /> },
    { name: "GitHub", icon: <FaGithub /> },
  ],
};

const SkillsSection = () => {
  return (
    <section className="py-20 text-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My Skills
          </h2>

          <div className="w-24 h-1 bg-cyan-400 mx-auto rounded-full"></div>

          <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
            Here are the technologies and tools I use to build modern,
            responsive, and full-stack web applications.
          </p>
        </div>

        {/* Skills Categories */}
        <div className="space-y-14">

          {Object.entries(skillsData).map(([category, skills]) => (
            <div key={category}>
              
              {/* Category Title */}
              <h3 className="text-2xl font-semibold mb-8 text-cyan-400">
                {category}
              </h3>

              {/* Skills Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
                
                {skills.map((skill, index) => (
                  <div
                    key={index}
                    className="border border-slate-700 hover:border-cyan-400 rounded-2xl p-6 flex flex-col items-center justify-center gap-4 hover:-translate-y-2 transition duration-300"
                  >
                    <div className="text-5xl text-cyan-400">
                      {skill.icon}
                    </div>

                    <h4 className="text-lg font-medium text-center">
                      {skill.name}
                    </h4>
                  </div>
                ))}

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default SkillsSection;