import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-16">
          
          <div className="md:w-1/2 relative">
             <div className="w-full h-80 md:h-96 bg-secondary rounded-lg overflow-hidden border border-gray-800 relative z-10">
                {/* Placeholder Image */}
                <div className="absolute inset-0 bg-gradient-to-tr from-accent/10 to-transparent"></div>
             </div>
             <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-accent rounded-lg -z-0 hidden md:block"></div>
          </div>

          <div className="md:w-1/2 space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">About Me</h2>
            <div className="h-1 w-20 bg-accent rounded"></div>
            
            <p className="text-gray-400 leading-relaxed text-lg">
              I am a passionate developer with a strong focus on frontend technologies. 
              My journey began with a curiosity for how things work on the web, and it has evolved into a career of building robust and beautiful applications.
            </p>
            
            <p className="text-gray-400 leading-relaxed text-lg">
              I specialize in React, Tailwind CSS, and modern JavaScript. I love solving complex problems and turning ideas into reality through code. When I'm not coding, I'm exploring new design trends or contributing to open source.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div>
                <h4 className="text-xl font-bold text-white">5+</h4>
                <p className="text-sm text-gray-500">Years Experience</p>
              </div>
              <div>
                <h4 className="text-xl font-bold text-white">50+</h4>
                <p className="text-sm text-gray-500">Projects Completed</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
