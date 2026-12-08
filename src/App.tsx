import Nav from "./sections/Nav";
import Hero from "./sections/Hero";
import Stats from "./sections/Stats";
import Work from "./sections/Work";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

function App() {
  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-[1280px] px-[clamp(20px,5vw,64px)]">
        <Nav />
        <main>
          <Hero />
          <Stats />
          <Work />
          <About />
          <Skills />
        </main>
      </div>
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
