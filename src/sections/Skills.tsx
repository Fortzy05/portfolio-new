import { useState } from "react";
import { SectionHeader } from "@/components/general/SectionHeader";
import { Skill, skillIcons, SKILLS } from "@/lib/constants/data";
import ErrorBoundary from "@/components/general/ErrorBoundary";


// const skills = [
//   { name: 'HTML5', icon: <FaHtml5 className="text-[#E34F26]" /> },
//   { name: 'CSS3', icon: <FaCss3Alt className="text-[#1572B6]" /> },
//   { name: 'Javascript', icon: <FaJs className="text-[#F7DF1E]" /> },
//   { name: 'Typescript', icon: <SiTypescript className="text-[#3178C6]" /> },
//   { name: 'Sass', icon: <FaSass className="text-[#CC6699]" /> },
//   { name: 'TailwindCSS', icon: <SiTailwindcss className="text-[#06B6D4]" /> },
//   { name: 'React', icon: <FaReact className="text-[#61DAFB]" /> },
//   { name: 'Next JS', icon: <SiNextdotjs className="text-white" /> },
//   { name: 'Node.js', icon: <FaNodeJs className="text-[#339933]" /> },
// ];

export const Skills = () => {
  return (
    <section id="skills" className="w-full py-12 my-12 lg:my-28">
      {/* Background decoration */}
      {/* <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-0"></div> */}

      <div className="container grid gap-16">
        <SectionHeader preheading="services" heading="Skill-Set" />

        <div className="flex gap-6 lg:items-center">
          <div className="flex-1">
            <ErrorBoundary>
              <div className="w-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-2 lg:gap-4">
                {SKILLS.map((item, idx) => (
                  <SkillsBox key={idx} {...item} />
                ))}
              </div>
            </ErrorBoundary>
          </div>
        </div>
      </div>
    </section>
  );
};



export interface SkillsBoxProps {
  skill: Skill;
}

function SkillsBox({ skill }: SkillsBoxProps) {
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => setIsHovered(true);

  const handleMouseLeave = () => setIsHovered(false);

  const imageClass = isHovered
    ? 'animate-[spin_5s_ease-in-out] animation-once transition-all duration-1000'
    : 'transition-all';

  return (
    <div
      // min-w-[140px] xs:min-w-[48.5%] sm:min-w-[160px] md:min-w-[160px] lg:min-w-[200px] max-w-max
      className="w-full flex items-center justify-center gap-2 lg:gap-3 
      py-6 md:py-8 lg:py-12 px-2 lg:px-4 rounded-[8px] bg-dark drop-shadow-[0_4px_4px_rgba(0,0,0,0.25)] 
      transform-style-3d perspective-1000 hover:scale-y-95 z-0"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}>
      <div className="relative w-9 lg:w-12 aspect-square">
        <img src={skillIcons[skill]} className={imageClass} alt={skill} loading="eager" />
      </div>
      <p className="text-xs md:text-sm lg:text-[16px] leading-[100%] font-medium font-montserrat text-[#FAFAFA]">
        {skill}
      </p>
    </div>
  );
}
