import { BrowserRouter } from "react-router-dom";
import Hero from "@/sections/Hero";
// import About from "@/sections/About";
import { Skills } from "@/sections/Skills";
import { Projects } from "@/sections/Projects";
import { Contact } from "@/sections/Contact";
import Header from "@/layout/Header";
import { Footer } from "@/layout/Footer";

function App() {
  return (
    <BrowserRouter>
      <div className="antialiased w-full min-h-full bg-darkBg text-light font-poppins grid">
        <Header />
        <main className="w-full z-[1] mt-1">
          <Hero />
          {/* <About /> */}
          <Skills />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
