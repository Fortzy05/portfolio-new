import { Link } from "react-router-dom";
import { Logo } from "../components/atoms/Logo";

export const Footer = () => {
  return (
    <footer className="w-full bg-darkBg border-t border-white/[0.06]">
      <section className="w-full container flex  flex-col sm:flex-row justify-between items-center gap-4">
        <Logo size="small" />



        <nav className="flex items-center gap-6 text-xs font-semibold text-ash">
          <Link to="/projects" className="hover:text-red transition-colors">
            Projects
          </Link>
          <Link to="/blog" className="hover:text-red transition-colors">
            Blog
          </Link>
          <Link to="/#contact" className="hover:text-red transition-colors">
            Contact
          </Link>
          <Link to="/privacy" className="hover:text-red transition-colors">
            Privacy
          </Link>
        </nav>
        <p className="text-ash">Copyright &copy; {new Date().getFullYear()}</p>
      </section>
    </footer>
  );
};
