import About from "./components/About";
import Experiences from "./components/Experiences";
import Footer from "./components/Footer";
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import Project from "./components/project";

const App = () => {
  return (
    <div>
      <div className="p-5 md:px-[15% ] ">
        <Navbar />
        <Home />
      </div>
      <About />
      <Experiences />
      <Project />
      <Footer />
    </div>
  );
};

export default App;
