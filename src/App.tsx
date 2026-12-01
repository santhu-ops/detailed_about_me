import { Footer } from "./components/layout/Footer";
import { Navbar } from "./components/layout/Navbar";
import { About } from "./components/sections/About";
import { Architecture } from "./components/sections/Architecture";
import { Contact } from "./components/sections/Contact";
import { DeveloperLab } from "./components/sections/DeveloperLab";
import { Explorer } from "./components/sections/Explorer";
import { Hero } from "./components/sections/Hero";
import { Process } from "./components/sections/Process";
import { Projects } from "./components/sections/Projects";
import { Solutions } from "./components/sections/Solutions";

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-ui focus:bg-brand focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Solutions />
        <Process />
        <Projects />
        <DeveloperLab />
        <Architecture />
        <Explorer />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
