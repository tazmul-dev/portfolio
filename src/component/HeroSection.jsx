import { FaGithub, FaLinkedin, FaFacebook, FaTwitter } from "react-icons/fa";

const HeroSection = () => {
  return (
    <section className="min-h-screen text-white flex items-center">
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
        
        {/* Left Content */}
        <div>
          <h2 className="text-xl text-cyan-400 font-semibold mb-2">
            Hello, I am
          </h2>

          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Tazmul Hossain
          </h1>

          <h3 className="text-2xl md:text-3xl font-semibold mb-6">
            Web Developer
          </h3>

          <p className="text-gray-300 leading-relaxed mb-8 max-w-lg">
            I am a passionate web developer focused on building modern,
            responsive, and user-friendly websites using React, Tailwind CSS,
            Node.js, and MongoDB.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mb-8">
            {/* Resume Download */}
            <a
              href="/resume.pdf"
              download
              className="bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-xl font-semibold transition duration-300"
            >
              Download Resume
            </a>

            {/* View Resume */}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-cyan-400 hover:bg-cyan-500 px-6 py-3 rounded-xl font-semibold transition duration-300"
            >
              View Resume
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-5 text-2xl">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 transition"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 transition"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 transition"
            >
              <FaFacebook />
            </a>

            <a
              href="https://twitter.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 transition"
            >
              <FaTwitter />
            </a>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex justify-center">
          <div className="w-80 h-80 rounded-full overflow-hidden border-4 border-cyan-400 shadow-lg">
            <img
              src="https://i.ibb.co/4pDNDk1/avatar.png"
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;