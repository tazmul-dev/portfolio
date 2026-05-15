const AboutSection = () => {
  return (
    <section className="py-20 text-white">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Title */}
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About Me
          </h2>

          <div className="w-24 h-1 bg-cyan-400 mx-auto rounded-full"></div>
        </div>

        {/* Content */}
        <div className="space-y-6 text-gray-300 leading-relaxed text-lg">
          
          <p>
            Hello! I am <span className="text-cyan-400 font-semibold">Tazmul Hossain</span>, 
            a passionate and dedicated Web Developer who enjoys creating modern, 
            responsive, and user-friendly web applications.
          </p>

          <p>
            My programming journey started with curiosity about how websites work. 
            At first, I learned HTML and CSS, then gradually moved into JavaScript, 
            React, Tailwind CSS, Node.js, Express.js, and MongoDB. 
            Every day I try to improve my skills by building projects and exploring 
            new technologies.
          </p>

          
          <p>
            My goal is to become a skilled Full Stack Developer and build impactful 
            digital experiences that solve real-world problems while continuously 
            learning and growing in the tech industry.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;