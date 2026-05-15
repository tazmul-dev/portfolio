import { FaGraduationCap, FaBookOpen } from "react-icons/fa";

const EducationSection = () => {
  return (
    <section className="py-20 text-white">
      <div className="max-w-6xl mx-auto px-6">

        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Education
          </h2>

          <div className="w-24 h-1 bg-cyan-400 mx-auto rounded-full"></div>

          <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
            My educational background and continuous learning journey in
            technology and web development.
          </p>
        </div>

        {/* Education Card */}
        <div className="border border-slate-700 rounded-3xl p-8 hover:border-cyan-400 transition duration-300">

          <div className="flex items-start gap-6">
            
            {/* Icon */}
            <div className="bg-cyan-400/10 p-5 rounded-2xl text-cyan-400 text-4xl">
              <FaGraduationCap />
            </div>

            {/* Content */}
            <div>
              <h3 className="text-2xl font-bold mb-2">
                Diploma in Computer Technology
              </h3>

              <h4 className="text-cyan-400 text-lg font-medium mb-3">
                Currently Studying
              </h4>

              <p className="text-gray-300 leading-relaxed mb-4">
                I am currently pursuing a Diploma in Computer Technology while
                continuously improving my skills in web development, programming,
                and modern technologies.
              </p>

              {/* Learning Topics */}
              <div className="flex flex-wrap gap-3">
                <span className="border border-slate-600 px-4 py-2 rounded-full text-sm">
                  Web Development
                </span>

                <span className="border border-slate-600 px-4 py-2 rounded-full text-sm">
                  React.js
                </span>

                <span className="border border-slate-600 px-4 py-2 rounded-full text-sm">
                  Node.js
                </span>

                <span className="border border-slate-600 px-4 py-2 rounded-full text-sm">
                  MongoDB
                </span>

                <span className="border border-slate-600 px-4 py-2 rounded-full text-sm">
                  Programming
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Learning */}
        <div className="mt-10 border border-slate-700 rounded-3xl p-8 hover:border-cyan-400 transition duration-300">
          
          <div className="flex items-start gap-6">

            {/* Icon */}
            <div className="bg-cyan-400/10 p-5 rounded-2xl text-cyan-400 text-4xl">
              <FaBookOpen />
            </div>

            {/* Content */}
            <div>
              <h3 className="text-2xl font-bold mb-3">
                Self Learning & Online Courses
              </h3>

              <p className="text-gray-300 leading-relaxed">
                Besides my academic studies, I actively learn through online
                courses, documentation, YouTube tutorials, and hands-on projects.
                I enjoy building real-world applications to strengthen my
                practical development skills.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default EducationSection;