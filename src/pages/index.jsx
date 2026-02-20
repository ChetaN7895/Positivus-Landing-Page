import MainLayout from "../layouts/MainLayout";

import Hero from "../components/sections/Hero";
import Sponsors from "../components/sections/Sponsors";
import Services from "../components/sections/Services";
import Process from "../components/sections/Process";
import Testimonials from "../components/sections/Testimonials";
import Contact from "../components/sections/Contact";

const Home = () => {
  return (
    <MainLayout
      title="Positivus"
      description="A beautiful and functional landing page design created specifically for digital marketing agencies. With its clean and modern design, Positivus is the perfect template to showcase your agency's services and case studies to potential clients. Built with React and TailwindCSS."
    >
      <Hero />
      <Sponsors />
      <Services />
      <Process />
      <Testimonials />
      <Contact />
    </MainLayout>
  );
};

export default Home;
