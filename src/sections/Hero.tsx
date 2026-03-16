// import { FaGithub, FaLinkedin, FaTwitter, FaWhatsapp } from "react-icons/fa";
import { FortzyButton } from "@/components/atoms/FortzyButton";
// import { CircleLink } from "@/components/general/CircleLink";
import { socialMediaLinks } from "@/lib/constants/data";
import { Link } from "react-router-dom";
const Hero = () => {
  return (
    <section id="hero" className="w-full py-12">
      <div className="container flex flex-col lg:flex-row lg:gap-16 lg:items-center lg:justify-between items-center justify-between">
        <div className="w-full max-w-[600px] flex flex-col gap-6 lg:gap-12">
          <div className="flex flex-col gap-10 font-montserrat text-light">
            <h1 className="text-[30px] md:text-[36px] font-bold leading-[110%]">
              Hi, I&apos;m <span className="text-red">Omorodion Fortune</span>
            </h1>
            <p className="font-poppins font-normal text-sm lg:text-base leading-[150%] tracking-normal">
              {/* A.K.A. <span className="text-red text-base lg:text-xl font-semibold">Codegiyu. </span> */}
              Experienced Frontend Developer skilled in React.js, Next.js, and
              TypeScript. Specializing in high-performance, scalable web
              applications with modern UI frameworks like TailwindCSS.
              Passionate about pixel-perfect UIs, seamless user experiences,
              real-time data streaming, and optimizing web performance.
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

          <div className="flex gap-8">
            {socialMediaLinks.map((item, idx) => (
              <SocialMediaLink key={idx} {...item} />
            ))}
            <FortzyButton variant="ghost" size="icon">
              <div className="relative w-[22px] lg:w-[30px] aspect-square">
                <img className="" src="/images/cv.svg" alt="cv" loading="eager" />
              </div>
            </FortzyButton>
          </div>

          {/* <div className="w-auto hidden lg:block">
            <CircleLink activeIndex={1} />
          </div> */}

          {/* <div className="flex gap-6 pt-8 text-gray-400">
            <a href="#" className="hover:text-white transition-colors text-2xl">
              <FaTwitter />
            </a>
            <a href="#" className="hover:text-white transition-colors text-2xl">
              <FaGithub />
            </a>
            <a href="#" className="hover:text-white transition-colors text-2xl">
              <FaLinkedin />
            </a>
            <a href="#" className="hover:text-white transition-colors text-2xl">
              <FaWhatsapp />
            </a>
          </div> */}
        </div>

        <div className="md:w-1/2 mt-12 md:mt-0 flex justify-center md:justify-end relative">
          <div className="relative w-72 h-80 md:w-[400px] md:h-[500px]">
            {/* Background Glow */}
            <div className="absolute -inset-4 bg-accent/20 blur-3xl rounded-full"></div>

            {/* Image Container */}
            <div className="w-full h-full bg-secondary rounded-2xl overflow-hidden shadow-2xl border border-gray-800 relative z-10 flex items-center justify-center group">
              {/* Placeholder or actual image if available */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-20"></div>
              <img
                src=""
                alt="Omorodion Fortune"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Decorative vertical line similar to reference */}
      {/* <div className="absolute left-10 md:left-20 top-1/2 transform -translate-y-1/2 h-40 w-px bg-gradient-to-b from-transparent via-gray-600 to-transparent hidden xl:block">
        <div className="w-2 h-2 bg-accent rounded-full absolute top-0 -left-[3px] animate-pulse"></div>
        <div className="w-2 h-2 bg-gray-600 rounded-full absolute bottom-0 -left-[3px]"></div>
      </div> */}
    </section>
  );
};

export default Hero;

export interface SocialMediaLinkProps {
  link: string;
  imgSrc: string;
  alt: string;
}

function SocialMediaLink({ link, imgSrc, alt }: SocialMediaLinkProps) {
  return (
    <Link to={link}>
      <div className="relative w-[22px] lg:w-[30px] aspect-square">
        <img className="lg:w-[30px] w-[22px] aspect-square" src={imgSrc} alt={alt} loading="eager" />
      </div>
    </Link>
  );
}
