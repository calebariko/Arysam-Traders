import Hero from "../components/Hero";
import Statsection from "../components/Statsection";
import About from "../components/About";
import ResourcesPreview from "../components/ResourcesPreview";
import CoursesPreview from "../components/CoursesPreview";

function Home() {
  return (
    <>
      <Hero />
      <Statsection />
      <About />
      <ResourcesPreview />
      <CoursesPreview />
    </>
  );
}

export default Home;
